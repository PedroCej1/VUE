import { defineStore } from 'pinia'

export const useMusicStore = defineStore('music', {
  state: () => ({
    artistas: [], // {id, nombre}
    discos: [] // {id, nombre, artistaId}
  }),
  actions: {
    addArtista(nombre) {
      const id = Date.now()
      this.artistas.push({ id, nombre })
    },
    editArtista(id, nombre) {
      const artista = this.artistas.find(a => a.id === id)
      if (artista) artista.nombre = nombre
    },
    deleteArtista(id) {
      this.artistas = this.artistas.filter(a => a.id !== id)
      // Borrar discos relacionados
      this.discos = this.discos.filter(d => d.artistaId !== id)
    },
    addDisco(nombre, artistaId) {
      const id = Date.now()
      this.discos.push({ id, nombre, artistaId })
    },
    editDisco(id, nombre, artistaId) {
      const disco = this.discos.find(d => d.id === id)
      if (disco) {
        disco.nombre = nombre
        disco.artistaId = artistaId
      }
    },
    deleteDisco(id) {
      this.discos = this.discos.filter(d => d.id !== id)
    }
  }
})