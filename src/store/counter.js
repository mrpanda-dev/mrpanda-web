import { defineStore } from "pinia";
import { ref } from "vue";
export const useCounterStore = defineStore("counter", () => {
  const walletId = ref("");
  const banlance = ref(0); //钱包余额
  function connectWallet(walletAddress) {
    walletId.value = walletAddress;
    localStorage.setItem("walletId", walletAddress);
  }
  // 初始化从缓存读取
  function init() {
    walletId.value = localStorage.getItem("walletId") || "";
  }
  function clearWalletId() {
    walletId.value = "";
    localStorage.removeItem("walletId");
  }
  return { walletId, banlance, connectWallet, init, clearWalletId };
});
