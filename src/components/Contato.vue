<script setup>
import data from "../content/data.json";
import { ref } from "vue";

const copied = ref(false);

function copyAddress() {
  navigator.clipboard?.writeText(data.contato.endereco).then(() => {
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1500);
  });
}

const subject = encodeURIComponent("Atendimento juridico");
const body = encodeURIComponent("Ola, gostaria de conversar sobre...");
const mailto = `mailto:${data.contato.email}?subject=${subject}&body=${body}`;
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.contato.email)}&su=${subject}`;
const wa = `https://wa.me/${data.contato.whatsapp.replace("+", "")}`;
</script>

<template>
  <section id="contato" class="py-16 bg-brand-paper">
    <div class="container mx-auto px-6">
      <h2 class="text-3xl md:text-4xl font-semibold text-brand-burgundy mb-6">Contato</h2>

      <div class="grid md:grid-cols-3 gap-6">
        <!-- WhatsApp -->
        <a
          :href="wa"
          target="_blank"
          rel="noopener"
          class="group rounded-2xl bg-white p-5 shadow-soft border border-brand-burgundy/10 transition-transform duration-200 hover:-translate-y-1"
        >
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 grid place-items-center rounded-xl bg-brand-burgundy/10 text-brand-burgundy">
              <svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5">
                <path
                  fill="currentColor"
                  d="M17.47 13.37c-.3-.18-1.76-1.03-2.03-1.14-.27-.1-.46-.15-.66.16-.2.31-.76.9-.93 1.08-.17.18-.34.2-.63.07-.3-.13-1.23-.45-2.35-1.45-.87-.77-1.46-1.72-1.63-2.01-.17-.29-.02-.45.11-.58.11-.1.26-.27.4-.41.14-.15.18-.25.27-.42.09-.18.05-.34-.02-.48-.07-.13-.66-1.58-.91-2.16-.24-.58-.48-.5-.66-.51l-.57-.01c-.2 0-.5.07-.76.34-.26.26-1 1-1 2.45 0 1.45 1.03 2.84 1.17 3.03.15.19 2.02 3.08 4.91 4.31 2.9 1.23 2.9.82 3.43.77.52-.05 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.43-.08-.12-.27-.2-.57-.37Z"
                />
              </svg>
            </div>
            <div>
              <p class="font-medium text-brand-burgundy">WhatsApp</p>
              <p class="text-sm text-brand-ink/70">Converse agora</p>
            </div>
          </div>
        </a>

        <!-- Email -->
        <div
          class="rounded-2xl bg-white p-5 shadow-soft border border-brand-burgundy/10 transition-transform duration-200 hover:-translate-y-1"
        >
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 grid place-items-center rounded-xl bg-brand-burgundy/10 text-brand-burgundy">
              <svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5">
                <path
                  fill="currentColor"
                  d="M12 12.713 3.375 6.375h17.25L12 12.713Zm0 2.574 8.625-6.338V18H3.375v-9.051l8.625 6.338Z"
                />
              </svg>
            </div>
            <div class="min-w-0">
              <p class="font-medium text-brand-burgundy">E-mail</p>
              <p class="text-sm text-brand-ink truncate">{{ data.contato.email }}</p>
              <div class="mt-2 flex gap-3">
                <a :href="mailto" class="link text-sm leading-5">Abrir no app</a>
                <a :href="gmail" target="_blank" rel="noopener" class="link text-sm leading-5">Abrir no Gmail</a>
              </div>
            </div>
          </div>
        </div>

        <!-- Endereco -->
        <div
          class="rounded-2xl bg-white p-5 shadow-soft border border-brand-burgundy/10 transition-transform duration-200 hover:-translate-y-1"
        >
          <div class="flex items-start gap-3">
            <div class="h-10 w-10 grid place-items-center rounded-xl bg-brand-burgundy/10 text-brand-burgundy">
              <svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5">
                <path
                  fill="currentColor"
                  d="M12 2.25a7.25 7.25 0 0 0-7.25 7.25c0 4.83 5.81 11.62 6.08 11.93.3.34.94.34 1.24 0 .27-.31 6.08-7.1 6.08-11.93A7.25 7.25 0 0 0 12 2.25Zm0 9.88a2.63 2.63 0 1 1 0-5.26 2.63 2.63 0 0 1 0 5.26Z"
                />
              </svg>
            </div>
            <div class="flex-1">
              <p class="font-medium text-brand-burgundy">Endereco</p>
              <p class="text-sm text-brand-ink">{{ data.contato.endereco }}</p>
              <div class="mt-2 flex gap-3">
                <button @click="copyAddress" class="link text-sm leading-5">Copiar</button>
                <a
                  v-if="data.contato.maps && data.contato.maps !== 'TODO'"
                  :href="data.contato.maps"
                  class="link text-sm leading-5"
                  target="_blank"
                  rel="noopener"
                >
                  Abrir mapa
                </a>
                <span v-if="copied" class="text-sm text-green-700">Copiado!</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p class="mt-6 text-sm/6 text-brand-ink/70">{{ data.avisoEtico }}</p>
    </div>
  </section>
</template>
