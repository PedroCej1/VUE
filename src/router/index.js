import Vue from 'vue'
import VueRouter from 'vue-router'

import ArtistasView from '@/views/ArtistasView.vue'
import DisneyView from "@/views/DisneyView.vue";
import DisneyDetail from "@/views/DisneyDetail.vue";

Vue.use(VueRouter)

const routes = [
  { path: '/', redirect: '/artistas' },
  { path: '/artistas', component: ArtistasView }, 
  { path: "/disney", component: DisneyView },
    { path: "/disney/detalle/:id", component: DisneyDetail, props: true },
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router