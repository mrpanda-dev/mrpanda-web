<template>
  <div class="tw min-h-[100vh] h-[100vh] overflow-y-auto">
    <div
      class="h-[100%] flex flex-col text-[#969696] bg-[url('@/assets/img/m_bg.png')] bg-no-repeat bg-[0_0] bg-[length:100%_550px] xl:bg-[url('@/assets/img/p_bg.png')] xl:bg-[length:100%_520px] xl:bg-[0_0]">
      <div class="flex mt-[72px] justify-center items-center xl:mt-[0px] xl:bg-[#1e1e1e] xl:justify-start xl:h-[50px]">
        <div
          class="flex w-[146px] h-[60px] bg-[url('@/assets/img/mr_panda_logo.png')] bg-no-repeat bg-center bg-[length:100%_100%] xl:bg-[url('@/assets/img/p_pandalogo.png')] xl:w-[121px] xl:h-[50px] xl:ml-[39px]">
        </div>
      </div>
      <div class="flex flex-col  xl:m-[0_auto] xl:flex-row">
        <div class="flex flex-col  mt-[13px] xl:m-[128px_40px_0_150px]">
          <div class="flex justify-center xl:justify-start">
            <span
              class="text-[#1e1e1e] text-[50px] font-[350] variation leading-[60px] font-source-han-sans xl:text-[64px] xl:leading-[80px]">Connect
              to</span>
          </div>
          <div class="flex justify-center xl:justify-start">
            <span
              class="text-[#1e1e1e] text-[58px] font-[900] leading-[60px] font-source-han-sans xl:text-[72px] xl:leading-[80px]">WEB3</span>
          </div>
          <div class="flex justify-center xl:justify-start">
            <img @click="connectWallet()" class="w-[133px] h-[40px] mt-[18px]" src="@/assets/img/joinUs.png" alt="" />
          </div>
        </div>
        <div class="flex justify-center mt-[25px] xl:mt-[62px]">
          <div
            class="w-[375px] h-[206px] bg-[url('@/assets/img/m_panda.png')] bg-no-repeat bg-center bg-[length:100%_100%] xl:w-[767px] xl:h-[408px] xl:bg-[url('@/assets/img/p_panda.png')]">
          </div>
        </div>
      </div>
      <div class="flex flex-col items-center flex-1 bg-[#1E1E1E]">
        <div
          class="p-[57px_47px_53px_47px]  xl:m-[0_auto] xl:gap-[70px] xl:flex xl:justify-between xl:p-[79px_150px_82px_150px]">
          <div class="flex flex-col items-center w-[280px]" v-for="item in AboutList">
            <div><img class="w-[200px] h-[200px] xl:mt-0" :class="item.mt ? 'mt-[70px]' : ''" :src="item.icon" alt="" /></div>
            <div
              class="text-[20px] text-center h-[58px] mt-[22px] xl:mt-[44px] text-[#BCFF2F] font-source-han-sans font-[700]"
              v-html="item.title"></div>
            <div class="text-[12px] mt-[28px]  font-source-han-sans font-normal text-[#969696]" v-html="item.content">
            </div>
          </div>
        </div>
      </div>
      <div
        class="flex mt-[auto] flex-col items-center p-[38px_28px] text-[11px] font-source-han-sans text-[#4d4d4d] bg-[#000000] xl:flex-row xl:justify-between xl:items-center">
        <div class="mb-[23px] xl:hidden">
          Copyright © Mr. Panda (Hong Kong) Technology Co., Ltd
        </div>
        <div>Charming Panda (HK) Technology Co., Limited</div>
        <div>Add：Room 605A, Cyberport 3,100Cyberport Road, Hong Kong</div>
        <div>Email：maxxuzhang@gmail.com</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import WalletConnectManager from "@/utils/WalletConnectManager";
const AboutList = ref([
  {
    title: `PANDA UNIVERSE <br>IP × AI × LIFESTYLE`,
    icon: new URL("@/assets/img/panda1.png", import.meta.url).href,
    content: `MR.PANDA! is a next-gen platform that merges original IP, AI utility, and lifestyle exploration into one immersive ecosystem.<br><br>Users engage in AI-generated quests, unlock NFTs, and connect with real-world brands to turn daily experiences into lasting cultural value. `,
    mt: false,
  },
  {
    title: "ONE TASK<br> ONE REWARD",
    icon: new URL("@/assets/img/panda2.png", import.meta.url).href,
    content: `Exploring IP, AI, and lifestyle with MR.PANDA! always leads to rewards.<br><br>Every digital quest and offline interaction is powered by AI to unlock tokens, collectibles, and exclusive experiences—helping users turn participation into lasting cultural and personal value.`,
    mt: true,
  },
  {
    title: "JOIN US",
    icon: new URL("@/assets/img/panda3.png", import.meta.url).href,
    content: `Over 500+ merchants have already joined the MR.PANDA! ecosystem, bringing AI-powered lifestyle quests to users worldwide.<br>Want to be part of it? Join the waitlist and connect with us on Twitter <a class="text-[#BCFF2F]">(https://x.com/mrpanda852?s=21&t=q0EPpgsftPDE2QXfd0JWvA)</a> to stay updated and engage with our growing community.`,
    mt: true,
  },
]);
const connectWallet = async () => {
  // await WalletConnectManager.getInstance().connectWallet()
  window.open("https://h5.mrpandavip.com/", "_blank");
};
</script>

<style lang="less" scoped>
.variation {
  -webkit-font-variation-settings: "opsz" auto;
  font-variation-settings: "opsz" auto;
}
</style>
