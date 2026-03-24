import Vue from 'vue'
import VueRouter from 'vue-router'

import ArtistasView from '@/views/ArtistasView.vue'
import HarryView from '@/views/HarryView.vue'

Vue.use(VueRouter)

const routes = [
  { path: '/', redirect: '/artistas' },
  { path: '/artistas', component: ArtistasView },
  { path: '/harry-potter', component: HarryView },
  //{ path: "/harry-potter/detalle/:id", component: DetalleView, props: true }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router