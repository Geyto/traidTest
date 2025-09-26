<script setup >
import { ref, computed, watch } from "vue";

const props = defineProps({
  modelValue: Number,
  options:Object,
})

const emit = defineEmits(["update:modelValue"]);

const open = ref(false);

const selectedLabel = computed(() => {
  const found = props.options.find(opt => opt.value === props.modelValue);
  return found ? found.label : props.options[0].label;
});

function toggleDropdown() {
  open.value = !open.value;
}

function selectOption(option) {
  emit("update:modelValue", option.value);
  open.value = false;
}

function handleClickOutside(e) {
  const dropdown = (e.target).closest(".dropdown");
  if (!dropdown) open.value = false;
}

watch(open, (val) => {
  if (val) document.addEventListener("click", handleClickOutside);
  else document.removeEventListener("click", handleClickOutside);
});
</script>

<template>
  <div class="dropdown relative w-full text-sm/4.5 text-white cursor-pointer" @click="toggleDropdown">
    <div class="dropdown-selected px-3 py-[10px] rounded-md border-1 border-transparent relative">
      {{ selectedLabel }}
    </div>
    <ul v-if="open" class="dropdown-options absolute top-[100%] w-full rounded-md border-1 border-transparent">
      <li
          v-for="option in options"
          :key="option.value"
          @click.stop="selectOption(option)"
          class="px-3 py-[11px] rounded-md border-1 border-transparent transition cursor-pointer hover:bg-[#2a2a2a]"
      >
        {{ option.label }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.dropdown-selected {
  background-image:
      linear-gradient(#191919, #191919),
      linear-gradient(0deg, #000000, #999999);
  background-origin: padding-box, border-box;
  background-clip: padding-box, border-box;
  box-sizing: border-box;
}
.dropdown-options {
  z-index: 20;
  background-image:
      linear-gradient(#191919, #191919),
      linear-gradient(0deg, #000000, #999999);
  background-origin: padding-box, border-box;
  background-clip: padding-box, border-box;
}
.dropdown-selected::after {
  content: url("../assets/img/icon/arrowDown.svg");
  position: absolute;
  right: 16px;
  height: 4px;
}
</style>