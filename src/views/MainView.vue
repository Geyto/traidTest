<script setup>
import Dropdown from "@/components/Dropdown.vue";
import {onMounted, ref} from "vue";
import {replaceSVG} from '@/utils/replaceSVG.js';
import Chart from "@/components/Chart.vue";

const selector1 = [{value: 1, label: 'Market Price1'}, {value: 2, label: 'Market Price2'}]
const selector2 = [{value: 1, label: 'Day'}, {value: 2, label: 'Week'}]
const selected1 = ref(null);
const selected2 = ref(null);
const shares = ref(100);
const price = ref(400);
const wrapper1 = ref(null);
const wrapper2 = ref(null);

function toggleActive(parent, className, classToggle) {
  const buttons = parent.value.querySelectorAll("." + className);
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove(classToggle));
      btn.classList.add(classToggle);
    });
  });
}

onMounted(() => {
  replaceSVG()
  toggleActive(wrapper1, 'time-btn', 'activeTime');
  toggleActive(wrapper2, 'head-btn', 'activeBtn');
});
</script>

<template>
  <main class="xl:flex relative p-2 gap-2">
    <div class="flex-1 rounded bg-[#0A0A0A]">
      <div ref="wrapper2" class="flex items-center box-border overflow-hidden justify-between bg-[#1F1F1F] py-[11px] px-10 rounded-t" role="tablist">
        <button
            class="head-btn activeBtn text-sm/4.5 relative transition py-[7px] box-border px-2 rounded-3xl cursor-pointer border-1 border-transparent text-[#999999]"
            role="tab"
            aria-selected="true">
          Chart
        </button>
        <button
            class="head-btn text-sm/4.5 relative transition py-[7px] box-border px-2 rounded-3xl cursor-pointer border-1 border-transparent text-[#999999]"
            role="tab"
            aria-selected="false">
          Options
        </button>
        <button
            class="head-btn text-sm/4.5 relative transition py-[7px] box-border px-2 rounded-3xl cursor-pointer border-1 border-transparent text-[#999999]"
            role="tab"
            aria-selected="false">
          News
        </button>
        <button
            class="head-btn text-sm/4.5 relative transition py-[7px] box-border px-2 rounded-3xl cursor-pointer border-1 border-transparent text-[#999999]"
            role="tab"
            aria-selected="false">
          Financials
        </button>
        <button
            class="head-btn text-sm/4.5 relative transition py-[7px] box-border px-2 rounded-3xl cursor-pointer border-1 border-transparent text-[#999999]"
            role="tab"
            aria-selected="false">
          Analysts
        </button>
        <button
            class="head-btn text-nowrap text-sm/4.5 relative transition py-[7px] box-border px-2 rounded-3xl cursor-pointer border-1 border-transparent text-[#999999]"
            role="tab"
            aria-selected="false">
          Risk Analysis
        </button>
        <button
            class="head-btn text-sm/4.5 relative transition py-[7px] box-border px-2 rounded-3xl cursor-pointer border-1 border-transparent text-[#999999]"
            role="tab"
            aria-selected="false">
          Releases
        </button>
        <button
            class="head-btn text-sm/4.5 relative transition py-[7px] box-border px-2 rounded-3xl cursor-pointer border-1 border-transparent text-[#999999]"
            role="tab"
            aria-selected="false">
          Notes
        </button>
        <button
            class="head-btn text-sm/4.5 relative transition py-[7px] box-border px-2 rounded-3xl cursor-pointer border-1 border-transparent text-[#999999]"
            role="tab"
            aria-selected="false">
          Profile
        </button>
      </div>

      <div class="px-6 py-3 md:flex items-start xl:items-center gap-10">
        <div>
          <div class="flex items-center mb-3 gap-3">
            <h2 class="flex items-center justify-between text-xl/5 text-white gap-2">
              MSFT<span class="text-sm">Microsoft Corp NASDAQ</span>
            </h2>
            <div class="flex items-center gap-2">
              <button class="w-6 h-6 cursor-pointer text-center border-white border-1 rounded-4xl" aria-label="Add to watchlist">
                <img class="m-auto" src="../assets/img/icon/showW.svg" alt="Watch">
              </button>
              <button class="w-6 h-6 cursor-pointer text-center border-white border-1 rounded-4xl" aria-label="Set notification">
                <img class="m-auto" src="../assets/img/icon/notification.svg" alt="Notify">
              </button>
            </div>
          </div>
          <div class="flex items-center gap-2 mb-3">
            <p class="text-[#0FEDBE] font-semibold text-[40px]/11">406.32</p>
            <div class="flex flex-col gap-1 text-sm">
              <p class="text-[#0FEDBE]">+2.24</p>
              <p class="text-[#0FEDBE]">+0.26%</p>
            </div>
          </div>
          <div class="flex items-center text-sm/4.5">
            <p class="text-[#999999] mr-1">After hours:</p>
            <p class="flex gap-1 items-center text-[#F63C6B]">
              <span>406.83</span><span>-0.27</span><span>-0.07%</span>
            </p>
            <span class="mx-2 bg-[#999999] w-0.25 h-2.5"></span>
            <span>19:59 04/26 EDT</span>
          </div>
        </div>

        <div class="grid flex-1 grid-cols-1 xl:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] md:mt-0 mt-2 gap-x-8 gap-y-1 text-sm/4.5 text-[#999999]">
          <div class="flex justify-between items-center gap-2">Open<span class="text-[#F63C6B]">401.23</span></div>
          <div class="flex justify-between items-center gap-2">Low<span class="text-[#F63C6B]">400.10</span></div>
          <div class="flex justify-between items-center gap-2">High<span class="text-[#0FEDBE]">408.36</span></div>
          <div class="flex justify-between items-center gap-2">52 wk high<span class="text-white">430.82</span></div>
          <div class="flex justify-between items-center gap-2">52 wk low<span class="text-white">273.13</span></div>
          <div class="flex justify-between items-center gap-2">Avg Vol (3M)<span class="text-white">21.73M</span></div>
          <div class="flex justify-between items-center gap-2">Shares Outstanding<span class="text-white">7.43B</span></div>
          <div class="flex justify-between items-center gap-2">Mkt Cap<span class="text-white">3.02T</span></div>
          <div class="flex justify-between items-center gap-2">Div Yield<span class="text-white">0.74%</span></div>
          <a class="flex justify-between text-white items-center gap-2" href="" aria-label="View all statistics">
            View all <img src="../assets/img/icon/arrowLeft.svg" alt="">
          </a>
        </div>
      </div>

      <div class="md:absolute top-82 xl:top-51.5 left-8 z-30">
        <div class="flex flex-wrap items-center gap-2 mb-2">
          <p class="text-sm/4.5">Open<span class="text-[#0FEDBE] ml-1">408.36</span></p>
          <p class="text-sm/4.5">High<span class="text-[#0FEDBE] ml-1">408.36</span></p>
          <p class="text-sm/4.5">Low<span class="text-[#0FEDBE] ml-1">408.36</span></p>
          <p class="text-sm/4.5">Close<span class="text-[#0FEDBE] ml-1">408.36</span><span class="text-[#0FEDBE] ml-2">+8.90</span><span class="text-[#0FEDBE] ml-1">+2.14%</span></p>
          <p class="text-sm/4.5">Vol<span class="text-[#0FEDBE] ml-1">56,254,781</span></p>
        </div>
        <div class="flex gap-y-2 flex-wrap items-center">
          <button class="mr-1 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Draw tool">
            <img src="../assets/img/icon/pen.svg" alt="Draw">
          </button>
          <button class="mr-2 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Clear drawings">
            <img src="../assets/img/icon/charIcon/close.svg" alt="Clear">
          </button>
          <span class="text-sm/4.5 text-[#8085FF] mr-2">MA50:406.98</span>
          <span class="text-sm/4.5 text-[#FFAA2B] mr-4">MA200:400.25</span>
          <button class="mr-2 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Line tool">
            <img src="../assets/img/icon/charIcon/stoke.svg" alt="Line">
          </button>
          <button class="mr-2 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Screenshot">
            <img src="../assets/img/icon/charIcon/photo.svg" alt="Screenshot">
          </button>
          <button class="mr-2 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Zoom in">
            <img src="../assets/img/icon/charIcon/plusglass.svg" alt="Zoom in">
          </button>
          <button class="mr-2 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Zoom out">
            <img src="../assets/img/icon/charIcon/minglass.svg" alt="Zoom out">
          </button>
          <button class="mr-2 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Text tool">
            <img src="../assets/img/icon/charIcon/text.svg" alt="Text">
          </button>
          <button class="mr-2 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Chart settings">
            <img src="../assets/img/icon/charIcon/char.svg" alt="Settings">
          </button>
          <button class="mr-2 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Pointer tool">
            <img src="../assets/img/icon/charIcon/point.svg" alt="Pointer">
          </button>
          <button class="bg-[#1F1F1F] rounded-xs p-1 cursor-pointer" aria-label="Annotation tool">
            <img src="../assets/img/icon/charIcon/pen.svg" alt="Annotate">
          </button>
        </div>
      </div>

      <div class="md:absolute md:pt-0 pt-2 top-198 xl:top-172 left-8 z-30">
        <button class="mr-1 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Edit indicators">
          <img src="../assets/img/icon/pen.svg" alt="Edit">
        </button>
        <button class="mr-2 rounded-xs p-1 cursor-pointer bg-[#1F1F1F]" aria-label="Close indicators">
          <img src="../assets/img/icon/charIcon/close.svg" alt="Close">
        </button>
        <span class="text-sm/4.5 text-white mr-2">RSI (6,14,24)</span>
        <span class="text-sm/4.5 text-[#00BDDD]">RSI 14:62:56</span>
      </div>

      <Chart class=""/>
      <div ref="wrapper1" class="flex mt-4 box-border overflow-hidden items-center gap-2 px-10 pt-[7px] border-t-1 border-[#1F1F1F]" role="tablist" aria-label="Time frames">
        <p class="text-sm/4.5 text-[#999999]">Time frame:</p>
        <button
            class="time-btn min-w-[32px] border-transparent transition mx-1.25 cursor-pointer flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="false">
          1m
        </button>
        <button
            class="time-btn min-w-[32px] border-transparent transition mx-1.25 cursor-pointer flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="false">
          5m
        </button>
        <button
            class="time-btn min-w-[32px] border-transparent transition mx-1.25 cursor-pointer flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="false">
          15m
        </button>
        <button
            class="time-btn min-w-[32px] border-transparent transition mx-1.25 cursor-pointer flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="false">
          30m
        </button>
        <button
            class="time-btn min-w-[32px] border-transparent activeTime transition cursor-pointer mx-1.25 flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="true">
          1h
        </button>
        <button
            class="time-btn min-w-[32px] border-transparent transition mx-1.25 cursor-pointer flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="false">
          2h
        </button>
        <button
            class="time-btn min-w-[32px] border-transparent transition mx-1.25 cursor-pointer flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="false">
          4h
        </button>
        <button
            class="time-btn min-w-[32px] border-transparent transition mx-1.25 cursor-pointer flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="false">
          D
        </button>
        <button
            class="time-btn min-w-[32px] border-transparent transition mx-1.25 cursor-pointer flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="false">
          W
        </button>
        <button
            class="time-btn min-w-[32px] border-transparent transition mx-1.25 cursor-pointer flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="false">
          M
        </button>
        <button
            class="time-btn min-w-[32px] border-transparent transition mx-1.25 cursor-pointer flex items-center justify-center max-w-8 border-1 box-border py-1.25 text-sm h-full w-full rounded-4xl"
            role="tab"
            aria-selected="false">
          All
        </button>
        <button class="flex min-w-[32px] border-transparent cursor-pointer items-center gap-1.5" aria-label="More time frames">
          2m <img src="../assets/img/icon/arrowDown.svg" alt="">
        </button>
      </div>
    </div>
    <aside class="lg:min-w-[350px] min-w-[300px] lg:mt-0 mt-5">
      <!-- Блок Trade -->
      <div class="rounded bg-[#0A0A0A]">
        <div class="flex rounded-t px-6 py-4 justify-between items-center font-medium bg-[#1F1F1F]">
          <h3>Trade</h3>
          <button class="cursor-pointer" aria-label="Trade settings">
            <img src="../assets/img/icon/burger.svg" alt="">
          </button>
        </div>
        <div>
          <!-- Переключатель Buy/Sell -->
          <div class="mb-4 grid grid-cols-2 items-center" role="tablist">
            <button
                class="trade__btn active relative py-4 flex items-center justify-center text-sm/4.5 text-[#999999] cursor-pointer"
                role="tab"
                aria-selected="true">
              Buy
            </button>
            <button
                class="trade__btn relative py-4 flex items-center justify-center text-sm/4.5 text-[#999999] cursor-pointer"
                role="tab"
                aria-selected="false">
              Sell
            </button>
          </div>

          <form action="">
            <div class="px-6">
              <p class="text-[#999999] text-sm/4.5 mt-4 mb-1">Order type</p>
              <Dropdown
                  :options="selector1"
                  v-model="selected1"
              />

              <p class="text-[#999999] text-sm/4.5 mt-4 mb-1.5 flex gap-1 items-center">
                Quantity
                <span class="text-[#00BDDD] shares relative font-medium rounded-2xl max-w-[52px] w-full text-center border-1 border-[#00BDDD] text-xs/4 box-border">Shares</span>
              </p>

              <label class="relative h-full block">
                <input
                    type="number"
                    v-model="shares"
                    class="w-full text-sm/4 px-3 py-[11px] rounded-md"
                    aria-label="Quantity"
                    min="0">
                <button
                    type="button"
                    @click="shares += 10"
                    class="absolute right-3 top-[13px] rotate-180 cursor-pointer"
                    aria-label="Increase by 10">
                  <img src="../assets/img/icon/arrowDown.svg" alt="">
                </button>
                <button
                    type="button"
                    @click="shares > 0 ? shares -= 10 : shares"
                    class="absolute right-3 bottom-[13px] cursor-pointer"
                    aria-label="Decrease by 10">
                  <img src="../assets/img/icon/arrowDown.svg" alt="">
                </button>
              </label>

              <div class="flex mt-2 gap-2.5 items-center">
                <button
                    @click.prevent="shares += 10"
                    class="bg-[#191919] py-2 max-w-[61.5px] w-full rounded-4xl cursor-pointer text-sm/4.5"
                    aria-label="Add 10 shares">
                  10
                </button>
                <button
                    @click.prevent="shares += 50"
                    class="bg-[#191919] py-2 max-w-[61.5px] w-full rounded-4xl cursor-pointer text-sm/4.5"
                    aria-label="Add 50 shares">
                  50
                </button>
                <button
                    @click.prevent="shares += 100"
                    class="bg-[#191919] py-2 max-w-[61.5px] w-full rounded-4xl cursor-pointer text-sm/4.5"
                    aria-label="Add 100 shares">
                  100
                </button>
                <button
                    @click.prevent="shares += 500"
                    class="bg-[#191919] py-2 max-w-[61.5px] w-full rounded-4xl cursor-pointer text-sm/4.5"
                    aria-label="Add 500 shares">
                  500
                </button>
                <button class="cursor-pointer" aria-label="Edit manually">
                  <img src="../assets/img/icon/pen.svg" alt="">
                </button>
              </div>

              <p class="text-[#999999] text-sm/4.5 mt-4 mb-1">Time-in-Force</p>
              <Dropdown
                  :options="selector2"
                  v-model="selected2"
              />

              <div class="flex relative items-center gap-2 mt-4 mb-1.5">
                <div class="toggleShadow toggle">
                  <input
                      type="checkbox"
                      id="toggle1"
                      name="check"
                      checked
                      aria-label="Enable stop price">
                  <label for="toggle1"></label>
                  <div class="supItem"></div>
                </div>
                Stop Price
              </div>

              <label class="price relative h-full block">
                <input
                    type="number"
                    v-model="price"
                    class="w-full text-sm/4 px-3 pl-[35px] py-[11px] rounded-md"
                    aria-label="Stop price"
                    min="0">
                <button
                    type="button"
                    @click="price += 10"
                    class="absolute right-3 top-[13px] rotate-180 cursor-pointer"
                    aria-label="Increase price by 10">
                  <img src="../assets/img/icon/arrowDown.svg" alt="">
                </button>
                <button
                    type="button"
                    @click="price > 0 ? price -= 10 : price"
                    class="absolute right-3 bottom-[13px] cursor-pointer"
                    aria-label="Decrease price by 10">
                  <img src="../assets/img/icon/arrowDown.svg" alt="">
                </button>
              </label>

              <p class="text-[#999999] text-sm/4.5 mt-1.5 mb-3.5">
                Est. Loss: <span class="text-[#F63C6B]">12,057.36</span>
              </p>
            </div>

            <div class="px-6 py-4 box-border borderDashed">
              <div class="flex flex-col gap-2 mb-4">
                <p class="flex text-[#999999] justify-between text-sm/4.5 items-center">
                  Buying Power<span class="text-white">$122,912.50</span>
                </p>
                <p class="flex text-[#999999] justify-between text-sm/4.5 items-center">
                  Transaction Fees<span class="text-white">$4.00</span>
                </p>
                <p class="flex text-[#999999] justify-between text-sm/4.5 items-center">
                  Estimated Total<span class="text-white">$40,000</span>
                </p>
              </div>

              <button
                  @click.prevent="console.log('Form submission')"
                  class="bg-[#0FEDBE] mb-3 py-[11px] block w-full text-sm/4.5 text-[#050505] cursor-pointer rounded"
                  aria-label="Buy MSFT shares">
                Buy MSFT
              </button>

              <a href="" class="flex items-center justify-center text-xs">
                Disclaimer <img src="../assets/img/icon/arrowLeft.svg" alt="">
              </a>
            </div>
          </form>
        </div>
      </div>

      <!-- Блок Time & Sales -->
      <div class="rounded bg-[#0A0A0A] mt-2">
        <div class="flex rounded-t px-6 py-4 justify-between items-center font-medium bg-[#1F1F1F]">
          <h3>Time & Sales</h3>
          <button class="cursor-pointer" aria-label="Time and sales settings">
            <img src="../assets/img/icon/burger.svg" alt="">
          </button>
        </div>

        <div class="px-5 mx-1 mt-4 pb-4 max-h-[158px] flex flex-col gap-3.5 scrollbar-thin border-box overflow-y-auto">
          <div class="flex items-center justify-between gap-4 text-white text-sm/4.5">
            <span>Time</span>
            <span>Price</span>
            <span>Quantity</span>
          </div>

          <div class="flex items-center justify-between gap-4 text-white text-sm/4.5">
            <span>16:59:32</span>
            <span>420.56</span>
            <span>25</span>
          </div>
          <div class="flex items-center justify-between gap-4 text-white text-sm/4.5">
            <span>16:59:32</span>
            <span>420.56</span>
            <span>25</span>
          </div>
          <div class="flex items-center justify-between gap-4 text-white text-sm/4.5">
            <span>16:59:32</span>
            <span>420.56</span>
            <span>25</span>
          </div>
          <div class="flex items-center justify-between gap-4 text-white text-sm/4.5">
            <span>16:59:32</span>
            <span>420.56</span>
            <span>25</span>
          </div>
          <div class="flex items-center justify-between gap-4 text-white text-sm/4.5">
            <span>16:59:32</span>
            <span>420.56</span>
            <span>25</span>
          </div>
          <div class="flex items-center justify-between gap-4 text-white text-sm/4.5">
            <span>16:59:32</span>
            <span>420.56</span>
            <span>25</span>
          </div>
          <div class="flex items-center justify-between gap-4 text-white text-sm/4.5">
            <span>16:59:32</span>
            <span>420.56</span>
            <span>25</span>
          </div>
        </div>
      </div>
    </aside>
  </main>
</template>

<style scoped>
.trade__btn:before {
  content: "";
  position: absolute;
  width: 100%;
  height: 100%;
  background: transparent;
  border-bottom: 1px solid #999999;
  transition: 0.4s;
}

.active {
  color: #0FEDBE;
}

.active:before {
  background: linear-gradient(0deg, #0FEDBE40, #09876C1A);
  border-bottom: 1px solid #0FEDBE;
}

.price:after {
  content: '$';
  position: absolute;
  color: white;
  font-size: 16px;
  top: 8px;
  left: 12px;
}

.borderDashed {
  border-top: 2px dashed transparent;
  border-image: repeating-linear-gradient(
      to right,
      #1F1F1F 0 8px,
      transparent 8px 16px
  ) 1 0 0 0;
}

.activeBtn {
  color: #00BDDD;
  border-color: rgba(45, 202, 255, 0.25);
  position: relative;

}

.activeTime {
  color: #00BDDD;
  border-color: rgba(45, 202, 255, 0.25);
  position: relative;
}

.activeBtn:after {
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

.activeBtn:before {
  content: '';
  position: absolute;
  height: 1px;
  width: 100%;
  background: radial-gradient(
      circle,
      rgba(0, 189, 221, 1) 0%,
      rgba(5, 5, 5, 0) 100%
  );
  bottom: -12px;
  right: 0px;
}

.activeTime:after {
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

.activeTime:before {
  content: '';
  position: absolute;
  height: 1px;
  width: 200%;
  background: radial-gradient(circle, rgba(0, 189, 221, 1) 0%, rgba(5, 5, 5, 0) 100%);
  top: -9px;
  right: -15px;
}

.trade__btn.active:after {
  content: '';
  position: absolute;
  width: 100%;
  height: 1px;
  background: radial-gradient(circle, rgba(15, 237, 190, 1) 0%, rgba(255, 255, 255, 0.1) 78%);
  bottom: -39px;
  right: -30px;
  z-index: 2;
}

.shares:after {
  content: '';
  position: absolute;
  width: 300%;
  height: 1px;
  background: radial-gradient(circle, rgba(45, 202, 255, 1) 0%, rgba(255, 255, 255, 0.1) 78%);
  bottom: -8px;
  right: -60px;
  z-index: 2;
}
/* нижняя горизонтальная линия */
.toggleShadow input[type="checkbox"]:checked ~ .supItem:after {
  content: '';
  position: absolute;
  width: 100px;
  height: 1px;
  background: linear-gradient(90deg, rgba(45, 202, 255, 1) 0%, rgba(255, 255, 255, 0.1) 78%);
  bottom: 7px;
  left: 8px;
  border-radius: 4px;
}

/* правая вертикальная линия */
.toggleShadow input[type="checkbox"]:checked ~ .supItem:before {
  content: '';
  position: absolute;
  width: 1px;
  height: 20px;
  background: linear-gradient(rgba(45, 202, 255, 1) 0%, rgba(255, 255, 255, 0.1) 78%);
  bottom: -20px;
  left: -1px;
  border-radius: 4px;
}

/* сам уголок */
.toggleShadow input[type="checkbox"]:checked ~ .supItem {
  position: absolute;
  top: 30px;
  width: 9px;
  height: 8px;
  border-top: 1px solid rgba(45, 202, 255, 1);
  border-left: 1px solid rgba(45, 202, 255, 1);
  border-top-left-radius: 4px;
  background: transparent;
  z-index: 2;
}
</style>