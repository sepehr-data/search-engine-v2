import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './index.css';
import 'vue3-toastify/dist/index.css'


import Vue3PersianDatetimePicker from 'vue3-persian-datetime-picker'
import Vue3Toastify, { type ToastContainerOptions } from 'vue3-toastify'


// ایجاد برنامه و ثبت مسیریاب
const app = createApp(App);

app.component('DatePicker', Vue3PersianDatetimePicker)
app.use(router)
app.use(Vue3Toastify, {
    autoClose: 3000,
    position: 'top-right',
    theme: 'light', // you can also use 'dark'
} as ToastContainerOptions)
app.use(Vue3PersianDatetimePicker, {
    name: 'DatePicker', // keep same name
    props: {
        // show Jalali to user, keep Gregorian value in model
        format: 'YYYY-MM-DD[T]HH:mm',         // value sent to your code (Gregorian)
        displayFormat: 'jYYYY/jMM/jDD HH:mm', // what the user sees (Jalali)
        type: 'datetime',
        editable: true,
        autoSubmit: true,
        inputClass: 'input input-bordered w-full', // DaisyUI styling
        color: '#570DF8', // optional (primary)
    },
})

app.mount('#app');