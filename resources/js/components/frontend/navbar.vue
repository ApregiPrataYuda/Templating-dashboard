<script>
export default {
  name: 'AppNavbar',
  data() {
    return {
      // Anda perlu mengelola status Dark Mode secara global, 
      // tetapi untuk contoh ini, kita simulasikan di sini:
      isDarkMode: false,
      isProfileDropdownOpen: false,
    };
  },
  methods: {
    toggleMode() {
      this.isDarkMode = !this.isDarkMode;
      // Di aplikasi nyata, Anda akan memancarkan event atau memanggil store (Vuex/Pinia) 
      // untuk mengubah mode gelap pada body/root element.
    },
    toggleProfileDropdown() {
      this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
    },
    // Jika Anda memiliki sistem state management untuk sidebar (seperti yang ditunjukkan di HTML),
    // Anda perlu memanggil metode global di sini. Untuk sementara, kita pakai placeholder.
    toggleSidebar() {
      console.log('Toggle Sidebar clicked (Hubungkan ke logika global)');
      // Contoh: this.$store.commit('toggleSidebar');
    }
  }
};
</script>

<template>
  <header class="topbar print:hidden shadow-sm shadow-slate-200/50 dark:shadow-slate-700/50">
      <div class="h-16 flex items-center bg-white dark:bg-darklight lg:px-6 px-4 backdrop-blur-sm dark:backdrop-blur-none transition-all duration-300">
          
          <div class="ltr:mr-2 rtl:ml-2">
              <button type="button" 
                  class="inline-flex items-center justify-center p-2 rounded-full h-8 w-8 transition-all duration-200 dark:text-gray-300 dark:hover:text-white" 
                  @click="toggleSidebar">
                  <i data-feather="menu" class="size-5"></i>
              </button>
          </div>

          <div class="relative hidden lg:block">
              <input type="text" class="form-input border-0 bg-transparent ltr:pl-8 rtl:pr-8 py-0 focus:ring-0 placeholder:text-gray-500" placeholder="Search...">
              <i data-feather="search" class="absolute h-5 w-5 text-gray-500 top-1/2 -translate-y-1/2 ltr:left-1 rtl:right-1"></i>
          </div>

          <div class="ms-auto flex items-center">
              <button type="button" 
                  class="inline-flex items-center justify-center p-2 rounded-full h-8 w-8 transition-all duration-200 dark:text-gray-300 dark:hover:text-white" 
                  @click="toggleMode">
                  <i data-feather="moon" class="size-5" v-if="!isDarkMode"></i>
                  <i data-feather="sun" class="size-5" v-else></i>
              </button>

              <div class="relative ltr:ml-3 rtl:mr-3">
                  <button @click="toggleProfileDropdown" type="button" class="inline-flex items-center">
                      <img src="" alt="user-profile" class="h-8 w-8 rounded-full border border-gray-300 dark:border-gray-600">
                      <span class="ltr:ml-2 rtl:mr-2 hidden lg:inline-block">
                          <span class="text-sm font-medium">David R.</span>
                          <span class="block text-xs text-gray-500 dark:text-gray-400">Admin</span>
                      </span>
                  </button>
                  
                  <div v-show="isProfileDropdownOpen" @click.outside="isProfileDropdownOpen = false" 
                      class="absolute ltr:right-0 rtl:left-0 mt-3 w-40 rounded-md shadow-lg bg-white dark:bg-dark z-50">
                      
                      <a href="pages-users-profile.html" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-darklight">
                          <i data-feather="user" class="size-4 inline-block ltr:mr-2 rtl:ml-2"></i> Profile
                      </a>
                      <a href="pages-users-settings.html" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-darklight">
                          <i data-feather="settings" class="size-4 inline-block ltr:mr-2 rtl:ml-2"></i> Settings
                      </a>
                      <div class="border-t border-gray-100 dark:border-gray-700"></div>
                      <a href="login.html" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-darklight">
                          <i data-feather="log-out" class="size-4 inline-block ltr:mr-2 rtl:ml-2"></i> Logout
                      </a>
                  </div>
              </div>
          </div>
      </div>
  </header>
</template>