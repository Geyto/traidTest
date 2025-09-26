<script setup>

</script>

<template>
  <nav class="flex lg:flex-col justify-between px-2 py-4 lg:w-16 lg:border-r border-b border-[#1F1F1F]" aria-label="Main navigation">
    <div class="flex lg:flex-col lg:gap-22 gap-6">
      <div class="flex items-center justify-center">
        <a href="#" aria-label="Home">
          <img class="m-auto" src="../assets/img/logo.svg" alt="Trading Platform">
        </a>
      </div>
      <div class="menu hidden lg:flex lg:flex-col gap-4" role="menubar" aria-label="Main menu">
        <a class="w-12 h-12 flex items-center justify-center rounded-[50%] border-1 box-border border-transparent"
           href="#"
           role="menuitem"
           aria-label="ShowList">
          <img class="svg" src="../assets/img/icon/show.svg" alt="">
        </a>
        <a class="w-12 h-12 flex items-center justify-center rounded-[50%] border-1 box-border border-transparent"
           href="#"
           role="menuitem"
           aria-label="Markets">
          <img class="svg" src="../assets/img/icon/market.svg" alt="">
        </a>
        <a class="activeLink w-12 h-12 flex items-center justify-center rounded-[50%] border-1 box-border border-transparent"
           href="#"
           role="menuitem"
           aria-label="Charts"
           aria-current="page">
          <img class="svg" src="../assets/img/icon/char.svg" alt="">
        </a>
        <a class="w-12 h-12 flex items-center justify-center rounded-[50%] border-1 box-border border-transparent"
           href="#"
           role="menuitem"
           aria-label="Wallet">
          <img class="svg" src="../assets/img/icon/wallet.svg" alt="">
        </a>
        <a class="w-12 h-12 flex items-center justify-center rounded-[50%] border-1 box-border border-transparent"
           href="#"
           role="menuitem"
           aria-label="Community">
          <img class="svg" src="../assets/img/icon/group.svg" alt="">
        </a>
      </div>
    </div>
    <div class="setting hidden lg:flex lg:flex-col gap-4" role="menubar" aria-label="Settings menu">
      <a class="w-12 h-12 flex items-center justify-center"
         href="#"
         role="menuitem"
         aria-label="Settings">
        <img class="svg" src="../assets/img/icon/setting.svg" alt="">
      </a>
      <a class="w-12 h-12 flex items-center justify-center"
         href="#"
         role="menuitem"
         aria-label="Messages">
        <img class="svg" src="../assets/img/icon/mail.svg" alt="">
      </a>
      <a class="w-12 h-12 flex items-center justify-center"
         href="#"
         role="menuitem"
         aria-label="Help">
        <img class="svg" src="../assets/img/icon/question.svg" alt="">
      </a>
    </div>
    <button class="lg:hidden cursor-pointer" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
      <img src="../assets/img/icon/burger.svg" alt="">
    </button>
  </nav>
</template>

<style scoped>
.activeLink {
  position: relative;
  color: #00BDDD;
  border-color: rgba(45, 202, 255, 0.25);

}
.activeLink:before{
  content: '';
  position: absolute;
  height: 120px;
  width: 1px;
  background: radial-gradient(
      circle,
      rgba(0, 189, 221, 1) 0%,
      rgba(5, 5, 5, 0) 100%
  );
  top: -30px;
  right: -9px;
  
}
@media (max-width: 1024px) {
  .activeLink:before{
    height: 1px;
    width: 120px;
    top: 63px;
    right: -37px;
  }
}
.activeLink:after{
  content: '';
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(
      circle,
      rgba(45, 202, 255, 1) 0%,
      rgba(125, 222, 255, 0.25) 74%
  );
  opacity: 10%;
  position: absolute;
  top: 0;
  left: 0;
}
</style>