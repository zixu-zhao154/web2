<template>
  <div id="app">
    <header>
      <nav>
        <router-link to="/">中文版</router-link> |
        <router-link to="/en">English Version</router-link>
      </nav>
    </header>
    <main>
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
#app {
  font-family: "Microsoft YaHei", "微软雅黑", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin: 0;
  padding: 20px;
}

header {
  margin-bottom: 30px;
}

nav {
  padding: 20px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
  margin: 0 10px;
}

nav a.router-link-exact-active {
  color: #42b983;
}

h1 {
  color: #34495e;
  font-size: 2em;
}

main {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
