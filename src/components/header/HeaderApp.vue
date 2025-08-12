<script setup lang="ts">

</script>

<template>
    <header class="header">
        <div class="header__top">
            <p class="active-link">User account</p>
            <a href="#" class="header__logout" @click.prevent="">
                <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M0 0H18.0396V2.61538H2.57709V31.3846H18.0396V34H0V0ZM25.3936 8.22918L34 16.9637L25.4291 26.3869L23.5355 24.6131L29.2705 18.3077H7.73126V15.6923H29.1028L23.5711 10.0785L25.3936 8.22918Z" fill="black"/>
                </svg>
            </a>
        </div>
        <nav class="header__nav">
            <ul class="header__nav-list">
                <li class="header__nav-item">
                    <RouterLink to="/" class="header__nav-link">Incomes</RouterLink>
                </li>
                <li class="header__nav-item">
                    <RouterLink to="/orders" class="header__nav-link">Orders</RouterLink>
                </li>
                <li class="header__nav-item">
                    <RouterLink to="/sales" class="header__nav-link">Sales</RouterLink>
                </li>
                <li class="header__nav-item">
                    <RouterLink to="/stocks" class="header__nav-link">Stocks</RouterLink>
                </li>
            </ul>
        </nav>
    </header>
</template>
<style lang="scss" scoped>
@use './HeaderApp.scss' as *;
</style>