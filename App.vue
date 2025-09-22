<template>
  <div id="app">
    <nav>
      <ul>
        <li><router-link to="/incomes">💰 Incomes</router-link></li>
        <li><router-link to="/orders">📝 Orders</router-link></li>
        <li><router-link to="/sales">📊 Sales</router-link></li>
        <li><router-link to="/stocks">📦 Stocks</router-link></li>
      </ul>
    </nav>
    <router-view />
  </div>
</template>

<script setup>
</script>

<style scoped>
nav {
  background: #1e293b;
  padding: 15px 40px;
  border-radius: 15px;
  display: flex;
  justify-content: center;
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
  margin: 20px auto;
  width: max-content;
}

nav ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
}

nav li {
  margin: 0 20px;
  position: relative;
}

nav a {
  text-decoration: none;
  color: #e0f2fe;
  font-weight: 600;
  font-size: 18px;
  padding: 10px 15px;
  border-radius: 12px;
  transition: all 0.3s ease;
}

nav a:hover {
  background: #4473b4;
  transform: translateY(-3px);
}

nav a.router-link-exact-active {
  background: #38a8dc;
  color: #fff;
  box-shadow: 0 4px 8px rgba(0,0,0,0.3);
}

@media (max-width: 600px) {
  nav ul {
    flex-direction: column;
    align-items: center;
  }
  nav li {
    margin: 10px 0;
  }
}
</style>
