<template>
  <v-app>
    <v-app-bar app color="primary" dark>

      <v-toolbar-title>Ejercicios</v-toolbar-title>

      <v-spacer></v-spacer>

      <v-btn text to="/artistas" router>
        Artistas
      </v-btn>

      
      <v-btn text to="/harry-potter" router>
        Harry Potter
      </v-btn>

    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script>

export default {
  name: 'App',

  data: () => ({
    //
  }),
};
</script>
