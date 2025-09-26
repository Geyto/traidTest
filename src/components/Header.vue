<script setup>

</script>

<template>
  <header class="flex flex-col gap-2 md:flex-row justify-between md:items-center box-border px-4 pt-4 pb-[15px] border-b border-[#1F1F1F]">
    <div class="flex">
      <div class="flex justify-between items-center">
        <div class="mr-1">
          <button aria-label="Back">
            <img src="../assets/img/icon/arrow.svg" alt="">
          </button>
        </div>
        <div class="mr-2">
          <img src="../assets/img/profile.png" alt="James Raymond profile picture">
        </div>
        <div class="mr-2">
          <p class="text-white text-sm/4.5">James Raymond</p>
          <p class="text-[#999999] text-xs">Account: 4453728992</p>
        </div>
        <div class="mx-4 w-[1px] h-[15px] bg-[#999999]" aria-hidden="true"></div>
        <div>
          <button aria-label="Notifications">
            <img src="../assets/img/icon/notification.svg" alt="">
          </button>
        </div>
      </div>
      <div class="lg:block hidden ml-6">
        <p class="text-[#999999] text-xs/6">Portfolio Balance</p>
        <p class="text-white text-sm/4.5">$623,098.17</p>
      </div>
      <div class="lg:block hidden ml-8">
        <p class="text-[#999999] text-xs/6">Available Funds</p>
        <p class="text-white text-sm/4.5">$122,912.50</p>
      </div>
    </div>
    <label class="search">
      <input type="text" placeholder="Search" class="text-sm/4.5 px-3 py-1.5" aria-label="Search stocks and symbols">
    </label>
  </header>

</template>

<style scoped>
.search{
  position: relative;
}
.search input{
  padding-left: 40px;
}
.search:after{
  content: url("../assets/img/icon/search.svg");
  position: absolute;
  top: 7px;
  left: 12px;
  width: 16px;
  height: 16px;
  pointer-events: none;
}
</style>