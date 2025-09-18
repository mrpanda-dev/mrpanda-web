import { ethers } from "ethers";
import { EthereumProvider } from "@walletconnect/ethereum-provider";
import { useCounterStore } from "@/store/counter";
import { ref } from "vue";
class WalletConnectManager {
  static instance;
  provider = ref(null);
  account = ref(null);
  recipient = ref("");
  usdtBalance = ref(null);
  store = useCounterStore();
  usdtContractAddress = "";
  usdtAbi = [
    "function transfer(address to, uint256 value) public returns (bool)",
  ];

  static getInstance() {
    if (!WalletConnectManager.instance) {
      WalletConnectManager.instance = new WalletConnectManager();
    }
    return WalletConnectManager.instance;
  }

  // 初始化 Provider
  async initProvider() {
    if (!this.provider.value) {
      this.provider.value = await EthereumProvider.init({
        projectId: "",
        chains: [1], // 以太坊主网
        showQrModal: true,
        disableProviderPing: true,
        metadata: {
          name: "MR.PANDA!",
          description: "WEB3 Wallet",
          url: window.location.origin,
          icons: [`${window.location.origin}/favicon.png`],
        },
      });

      // 监听连接事件
      this.provider.value.on("connect", async () => {
        console.log("✅ WalletConnect 已连接");
        await this.fetchAccount();
      });

      // 监听断开事件
      this.provider.value.on("disconnect", () => {
        console.log("❌ 钱包已断开");
        this.disconnectWalletClear();
      });
    }
  }

  // 获取账户信息
  async fetchAccount() {
    const ethersProvider = new ethers.providers.Web3Provider(
      this.provider.value
    );
    const signer = ethersProvider.getSigner();
    this.account.value = await signer.getAddress();
    console.log("当前钱包地址:", this.account.value);

    // 更新余额
    this.store.banlance = Number(await this.getBalance());
    this.store.connectWallet(this.account.value);
  }

  // 连接钱包
  async connectWallet() {
    // 初始化 Provider
    if (!this.provider.value) {
      await this.initProvider();
    }

    // 如果已有 Session，直接拿地址
    if (this.provider.value.session) {
      console.log("已有 session，直接读取账户");
      await this.fetchAccount();
      return;
    }

    // 没有 session，发起连接
    console.log("开始连接钱包...");
    await this.provider.value.connect();
    await this.fetchAccount();
  }

  // 清空状态
  disconnectWalletClear() {
    this.store.banlance = 0;
    this.provider.value = null;
    this.account.value = null;
    this.store.clearWalletId();
  }

  // 断开连接
  async disconnectWallet() {
    if (this.provider.value) {
      try {
        await this.provider.value.disconnect();
      } catch (e) {
        console.warn("断开钱包失败:", e);
      }
    }
    this.disconnectWalletClear();
    console.log("❌ 钱包链接已断开");
  }

  // 获取 USDT 余额
  async getBalance() {
    if (!this.account.value || !this.provider.value) {
      console.log("❌ 钱包未连接，无法查询余额");
      return 0;
    }
    try {
      const ethersProvider = new ethers.providers.Web3Provider(
        this.provider.value,
        "any"
      );
      const signer = ethersProvider.getSigner();
      const usdtContract = new ethers.Contract(
        this.usdtContractAddress,
        ["function balanceOf(address owner) view returns (uint256)"],
        signer
      );
      const balance = await usdtContract.balanceOf(this.account.value);
      this.usdtBalance.value = ethers.utils.formatUnits(balance, 6);
      return this.usdtBalance.value;
    } catch (error) {
      console.error("❌ 查询 USDT 余额失败:", error);
      return 0;
    }
  }

  // USDT 转账
  async transferUSDT(amount) {
    if (!this.account.value || !this.recipient.value || !this.provider.value) {
      console.log("❌ 钱包未连接");
      return;
    }

    try {
      const ethersProvider = new ethers.providers.Web3Provider(
        this.provider.value,
        "any"
      );
      const signer = ethersProvider.getSigner();
      const usdtContract = new ethers.Contract(
        this.usdtContractAddress,
        this.usdtAbi,
        signer
      );

      const decimals = 6;
      const amountToSend = ethers.utils.parseUnits(amount.toString(), decimals);
      const tx = await usdtContract.transfer(
        this.recipient.value,
        amountToSend,
        {
          gasLimit: 100000,
        }
      );

      const receipt = await tx.wait();
      if (receipt.status === 0) {
        throw new Error("交易失败（可能被矿工拒绝）");
      }
      console.log("✅ 交易成功");
      this.store.banlance = Number(await this.getBalance());
    } catch (error) {
      console.error("❌ 交易失败:", error);
    }
  }
}

export default WalletConnectManager;
