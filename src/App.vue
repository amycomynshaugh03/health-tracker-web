<template>
  <div class="app-layout">
    <div class="container">
      <nav class="navbar navbar-expand-lg navbar-light">
        <RouterLink class="navbar-brand" to="/">Home</RouterLink>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <RouterLink class="nav-link" to="/users">Users</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/activities">Activities</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/search">Search</RouterLink>
            </li>
          </ul>
        </div>
      </nav>
      <div class="content mt-3">
        <div class="container-fluid">
          <RouterView :key="$route.fullPath" />
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.navbar {
  background-color: #e3f2fd;
}
</style>