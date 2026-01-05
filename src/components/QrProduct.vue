<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import axios from 'axios';

const qrImageUrl = ref('');

onMounted(async () => {
  try {
    const res = await axios.get(
      'https://quickchart.io/qr?text=Here\'s%20my%20text&dark=f00&light=0ff&ecLevel=Q&format=svg',
      { responseType: 'blob' }
    );
    qrImageUrl.value = URL.createObjectURL(res.data);
  } catch (err) {
    console.error(err);
  }
});

// avoid leaking object URLs
onUnmounted(() => {
  if (qrImageUrl.value) URL.revokeObjectURL(qrImageUrl.value);
});
</script>

<template>
  <div class="qr-product d-flex justify-content-center align-items-center">
    <input type="hidden" name="qrImageUrl" :value="qrImageUrl" />
    <img :src="qrImageUrl || 'https://quickchart.io/qr?text=Here\'s%20my%20text&dark=f00&light=0ff&ecLevel=Q&format=svg'" alt="QR Code for Product" />
  </div>
</template>
