<script>
export default {
  name: 'SidebarMenu',
  data() {
    return {
      activeMenu: 'dashboard', // Inisialisasi menu yang aktif
      activeSubMenu: '', // Inisialisasi sub-menu yang aktif (untuk nested dropdowns)
    };
  },
  methods: {
    // Metode untuk mengaktifkan/menonaktifkan menu utama (level 1)
    toggle(menuName) {
      if (this.activeMenu === menuName) {
        this.activeMenu = ''; // Tutup jika sudah terbuka
      } else {
        this.activeMenu = menuName; // Buka menu yang baru
        this.activeSubMenu = ''; // Tutup semua sub-menu saat menu utama berubah
      }
    },
    // Metode untuk mengaktifkan/menonaktifkan sub-menu (level 2)
    toggleSubMenu(subName) {
      if (this.activeSubMenu === subName) {
        this.activeSubMenu = ''; // Tutup jika sudah terbuka
      } else {
        this.activeSubMenu = subName; // Buka sub-menu yang baru
      }
    }
  }
};
</script>

<template>
  <nav class="sidebar lg:z-[9] z-[10] group-data-[sidebar=brand]/item:border-sky-600 dark:border-darkborder">
    <div class="h-full bg-white dark:bg-darklight group-data-[sidebar=dark]/item:bg-darklight group-data-[sidebar=brand]/item:bg-sky-600">
      <div class="p-4">
        <a href="index.html" class="w-full main-logo">
          <img src="" class="mx-auto dark-logo h-7 logo dark:hidden group-data-[sidebar=dark]/item:hidden group-data-[sidebar=brand]/item:hidden" alt="logo" />
          <img src="" class="hidden mx-auto light-logo h-7 logo dark:block group-data-[sidebar=dark]/item:block group-data-[sidebar=brand]/item:block" alt="logo" />
          <img src="" class="hidden mx-auto logo-icon h-7" alt="">
        </a>
      </div>
      <div class="h-[calc(100vh-60px)] overflow-y-auto overflow-x-hidden px-5 pb-4 space-y-16 detached-menu">
        <ul class="relative flex flex-col gap-1">

          <h2 class="my-2 text-sm text-slate-500 group-data-[sidebar=dark]/item:text-slate-500 group-data-[sidebar=brand]/item:text-sky-200"><span>Menu</span></h2>

          <li class="menu nav-item main-menu">
            <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group"
              :class="{ 'active': activeMenu === 'dashboard' }" @click="toggle('dashboard')">
              <div class="flex items-center">
                <i data-feather="life-buoy" class="size-4"></i>
                <span class="ltr:pl-1.5 rtl:pr-1.5">Dashboard</span>
              </div>
              <div class="flex items-center justify-center w-4 h-4 dropdown-icon"
                :class="{ '!rotate-180': activeMenu === 'dashboard' }">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
              </div>
            </a>
            <ul v-show="activeMenu === 'dashboard'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
              <li><a href="index.html">Default</a></li>
              <li><a href="crm-dashboard.html">CRM</a></li>
              <li><a href="dashboard-real-estate.html">Real Estate</a></li>
              <li><a href="project-dashboard.html">Projects</a></li>
              <li><a href="blog.html">Blog</a></li>
            </ul>
          </li>

          <li class="menu nav-item main-menu">
            <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group"
              :class="{ 'active': activeMenu === 'apps' }" @click="toggle('apps')">
              <div class="flex items-center">
                <i data-feather="grid" class="size-4"></i>
                <span class="ltr:pl-1.5 rtl:pr-1.5">Apps</span>
              </div>
              <div class="flex items-center justify-center w-4 h-4 dropdown-icon"
                :class="{ '!rotate-180': activeMenu === 'apps' }">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
              </div>
            </a>
            <ul v-show="activeMenu === 'apps'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
              <li><a href="email.html">email</a></li>
              <li><a href="chat.html">chat</a></li>

              <li class="subMenu">
                <a class="items-center" href="javascript:void(0);" :class="{ 'active': activeSubMenu === 'ecommerce' }" @click="toggleSubMenu('ecommerce')">
                  <div class="flex items-center"><span>Ecommerce</span></div>
                  <div class="flex items-center w-4 h-4 ltr:ml-auto rtl:mr-auto dropdown-icon"
                    :class="{ '!rotate-180': activeSubMenu === 'ecommerce' }">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                  </div>
                </a>
                <ul v-show="activeSubMenu === 'ecommerce'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                  <li><a href="products.html">Products</a></li>
                  </ul>
              </li>

              <li class="subMenu">
                <a class="items-center" href="javascript:void(0);" :class="{ 'active': activeSubMenu === 'real-estate' }" @click="toggleSubMenu('real-estate')">
                  <div class="flex items-center"><span>Real Estate</span></div>
                  <div class="flex items-center w-4 h-4 ltr:ml-auto rtl:mr-auto dropdown-icon"
                    :class="{ '!rotate-180': activeSubMenu === 'real-estate' }">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                  </div>
                </a>
                <ul v-show="activeSubMenu === 'real-estate'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                  <li><a href="property-list.html">Property List</a></li>
                  </ul>
              </li>
              
              <li><a href="calender.html">Calendar</a></li>
              <li><a href="kanban.html">Kanban</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="invoice.html">invoice</a></li>
              <li><a href="gallery.html">Gallery</a></li>
            </ul>
          </li>

          <h2 class="my-2 text-sm text-slate-500 group-data-[sidebar=dark]/item:text-slate-500 group-data-[sidebar=brand]/item:text-sky-200"><span>Users & Pages</span></h2>
          <li class="menu nav-item main-menu">
            <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group" :class="{'active' : activeMenu === 'users'}" @click="toggle('users')">
                <div class="flex items-center">
                    <i data-feather="user" class="size-4"></i>
                    <span class="ltr:pl-1.5 rtl:pr-1.5">Users</span>
                </div>
                <div class="flex items-center justify-center w-4 h-4 dropdown-icon" :class="{'!rotate-180' : activeMenu === 'users'}">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                </div>
            </a>
            <ul v-show="activeMenu === 'users'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                <li><a href="pages-users-profile.html">Profile</a></li>
                <li><a href="pages-users-settings.html">Settings</a></li>
            </ul>
          </li>
          <li class="menu nav-item main-menu">
            <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group dark:text-white/80" :class="{'active' : activeMenu === 'pages'}" @click="toggle('pages')">
                <div class="flex items-center">
                    <i data-feather="feather" class="size-4"></i>
                    <span class="ltr:pl-1.5 rtl:pr-1.5">Pages</span>
                </div>
                <div class="flex items-center justify-center w-4 h-4 dropdown-icon" :class="{'!rotate-180' : activeMenu === 'pages'}">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                </div>
            </a>
            <ul v-show="activeMenu === 'pages'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                <li><a href="blank.html">Starter Page</a></li>
                <li><a href="team.html">Team</a></li>
                <li><a href="faqs.html">FAQs</a></li>
                <li><a href="pages-maintenance.html">maintenance</a></li>
                <li><a href="pages-maintenance-2.html">maintenance 2</a></li>
                <li><a href="pages-coming-soon.html">coming soon</a></li>
                <li><a href="pages-coming-soon-2.html">coming soon 2</a></li>
                <li><a href="pages-404.html">404 Error</a></li>
                <li><a href="pages-500.html">500 Error</a></li>
                <li><a href="pages-503.html">503 Error</a></li>
            </ul>
          </li>
          <li class="menu nav-item main-menu">
            <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group" :class="{'active' : activeMenu === 'layout'}" @click="toggle('layout')">
                <div class="flex items-center">
                    <i data-feather="layout" class="size-4"></i>
                    <span class="ltr:pl-1.5 rtl:pr-1.5">Layout</span>
                </div>
                <div class="flex items-center justify-center w-4 h-4 dropdown-icon" :class="{'!rotate-180' : activeMenu === 'layout'}">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                </div>
            </a>
            <ul v-show="activeMenu === 'layout'" x-collapse class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                <li><a href="creative.html">Creative Detached</a></li>
                <li><a href="detached.html">Detached</a></li>
            </ul>
          </li>
          <li class="menu nav-item main-menu">
            <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group" :class="{'active' : activeMenu === 'authentication'}" @click="toggle('authentication')">
                <div class="flex items-center">
                    <i data-feather="lock" class="size-4"></i>
                    <span class="ltr:pl-1.5 rtl:pr-1.5">Authentication</span>
                </div>
                <div class="flex items-center justify-center w-4 h-4 dropdown-icon" :class="{'!rotate-180' : activeMenu === 'authentication'}">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                </div>
            </a>
            <ul v-show="activeMenu === 'authentication'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                <li><a href="login.html">Sign In</a></li>
                <li><a href="signup.html">Sign Up</a></li>
                <li><a href="reset-pw.html">Reset Password</a></li>
            </ul>
          </li>


          <h2 class="my-2 text-sm text-slate-500 group-data-[sidebar=dark]/item:text-slate-500 group-data-[sidebar=brand]/item:text-sky-200"><span>UI Kit</span></h2>
          <li class="menu nav-item main-menu">
              <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group" :class="{'active' : activeMenu === 'elements'}" @click="toggle('elements')">
                  <div class="flex items-center">
                      <i data-feather="zap" class="size-4"></i>
                      <span class="ltr:pl-1.5 rtl:pr-1.5">UI Elements</span>
                  </div>
                  <div class="flex items-center justify-center w-4 h-4 dropdown-icon" :class="{'!rotate-180' : activeMenu === 'elements'}">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                  </div>
              </a>
              <ul v-show="activeMenu === 'elements'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                  <li><a href="ui-alerts.html">Alerts</a></li>
                  <li><a href="ui-buttons.html">Buttons</a></li>
                  <li><a href="ui-buttons-group.html">buttons group</a></li>
                  <li><a href="ui-badge.html">badge</a></li>
                  <li><a href="ui-breadcrumb.html">breadcrumb</a></li>
                  <li><a href="ui-videos.html">videos</a></li>
                  <li><a href="ui-images.html">Images</a></li>
                  <li><a href="ui-dropdowns.html">dropdowns</a></li>
                  <li><a href="ui-typography.html">typography</a></li>
                  <li><a href="ui-avatar.html">Avatar</a></li>
                  <li><a href="ui-tooltips.html">tooltips</a></li>
                  <li><a href="ui-loader.html">loader</a></li>
                  <li><a href="ui-pagination.html">pagination</a></li>
                  <li><a href="ui-progress-bar.html">progress bar</a></li>
              </ul>
          </li>
          <li class="menu nav-item main-menu">
              <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group" :class="{'active' : activeMenu === 'components'}" @click="toggle('components')">
                  <div class="flex items-center">
                      <i data-feather="box" class="size-4"></i>
                      <span class="ltr:pl-1.5 rtl:pr-1.5">Components</span>
                  </div>
                  <div class="flex items-center justify-center w-4 h-4 dropdown-icon" :class="{'!rotate-180' : activeMenu === 'components'}">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                  </div>
              </a>
              <ul v-show="activeMenu === 'components'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                  <li><a href="ui-tabs.html">tabs</a></li>
                  <li><a href="ui-accordions.html">accordions</a></li>
                  <li><a href="ui-modals.html">modals</a></li>
                  <li><a href="ui-clipboard.html">clipboard</a></li>
                  <li><a href="ui-notification.html">Notification</a></li>
                  <li><a href="ui-carousel.html">carousel</a></li>
                  <li><a href="ui-pricing.html">pricing</a></li>
                  <li><a href="ui-lightbox.html">lightbox</a></li>
                  <li><a href="ui-countdown.html">Countdown</a></li>
                  <li><a href="ui-counter.html">Counter</a></li>
                  <li><a href="ui-flatpickr.html">Flatpickr</a></li>
              </ul>
          </li>
          <li class="menu nav-item">
              <a href="chart.html" class="nav-link group" :class="{'active' : activeMenu === 'chart'}" @click="toggle('chart')">
                  <div class="flex items-center">
                      <i data-feather="pie-chart" class="size-4"></i>
                      <span class="ltr:pl-1.5 rtl:pr-1.5">Chart</span>
                  </div>
              </a>
          </li>
          <li class="menu nav-item main-menu">
              <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group" :class="{'active' : activeMenu === 'icons'}" @click="toggle('icons')">
                  <div class="flex items-center">
                      <i data-feather="at-sign" class="size-4"></i>
                      <span class="ltr:pl-1.5 rtl:pr-1.5">Icons</span>
                  </div>
                  <div class="flex items-center justify-center w-4 h-4 dropdown-icon" :class="{'!rotate-180' : activeMenu === 'icons'}">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                  </div>
              </a>
              <ul v-show="activeMenu === 'icons'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                  <li><a href="icons.html">Remix</a></li>
                  <li><a href="icons-feather.html">Feather</a></li>
              </ul>
          </li>
          <li class="menu nav-item">
              <a href="drag-and-drop.html" class="nav-link group" :class="{'active' : activeMenu === 'drag-and-drop'}" @click="toggle('drag-and-drop')">
                  <div class="flex items-center">
                      <i data-feather="codepen" class="size-4"></i>
                      <span class="ltr:pl-1.5 rtl:pr-1.5">Drag & Drop</span>
                  </div>
              </a>
          </li>


          <h2 class="my-2 text-sm text-slate-500 group-data-[sidebar=dark]/item:text-slate-500 group-data-[sidebar=brand]/item:text-sky-200"><span>Table & Forms</span></h2>
          <li class="menu nav-item main-menu">
              <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group" :class="{'active' : activeMenu === 'forms'}" @click="toggle('forms')">
                  <div class="flex items-center">
                      <i data-feather="file-text" class="size-4"></i>
                      <span class="ltr:pl-1.5 rtl:pr-1.5">Forms</span>
                  </div>
                  <div class="flex items-center justify-center w-4 h-4 dropdown-icon" :class="{'!rotate-180' : activeMenu === 'forms'}">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                  </div>
              </a>
              <ul v-show="activeMenu === 'forms'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                  <li><a href="forms-basic.html">Basic</a></li>
                  <li><a href="forms-input-group.html">Input Group</a></li>
                  <li><a href="forms-editors.html">Editors</a></li>
                  <li><a href="forms-validation.html">Validation</a></li>
                  <li><a href="forms-checkbox.html">Checkbox</a></li>
                  <li><a href="forms-radio.html">Radio</a></li>
                  <li><a href="forms-switches.html">Switches</a></li>
              </ul>
          </li>
          <li class="menu nav-item main-menu">
              <a href="javascript:void(0);" class="items-center justify-between text-black nav-link group" :class="{'active' : activeMenu === 'table'}" @click="toggle('table')">
                  <div class="flex items-center">
                      <i data-feather="rss" class="size-4"></i>
                      <span class="ltr:pl-1.5 rtl:pr-1.5">Tables</span>
                  </div>
                  <div class="flex items-center justify-center w-4 h-4 dropdown-icon" :class="{'!rotate-180' :  activeMenu === 'table'}">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6"><path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z" fill="currentColor"></path></svg>
                  </div>
              </a>
              <ul v-show="activeMenu === 'table'" class="flex flex-col gap-1 text-black sub-menu dark:text-white/60 group-data-[sidebar=dark]/item:text-white/60 group-data-[sidebar=brand]/item:text-sky-200">
                  <li><a href="tables-basic.html">Basic</a></li>
                  <li><a href="tables-datatables.html">datatables</a></li>
                  <li><a href="tables-editable.html">editable</a></li>
              </ul>
          </li>
          
          <h2 class="my-2 text-sm text-slate-500 group-data-[sidebar=dark]/item:text-slate-500 group-data-[sidebar=brand]/item:text-sky-200"><span>Supports</span></h2>
          <li class="menu nav-item">
              <a href="https://sliced-tailwind.netlify.app/docs/html/#change" target="_blank" class="nav-link group">
                  <div class="flex items-center">
                      <i data-feather="git-pull-request" class="size-4"></i>
                      <span class="ltr:pl-1.5 rtl:pr-1.5">Changelog</span>
                  </div>
              </a>
          </li>
          <li class="menu nav-item">
              <a href="https://sliced-tailwind.netlify.app/docs/html/" target="_blank" class="nav-link group">
                  <div class="flex items-center">
                      <i data-feather="file" class="size-4"></i>
                      <span class="ltr:pl-1.5 rtl:pr-1.5">Documentation</span>
                  </div>
              </a>
          </li>

        </ul>
        <div class="relative p-4 pt-0 text-center rounded-md bg-purple help-box group-data-[sidebar=brand]/item:bg-sky-500">
          <div class="relative -top-6">
            <span class="text-black mx-auto border border-slate-200 shadow-[0_0.75rem_1.5rem_rgba(18,38,63,.03)]  bg-white flex items-center justify-center h-12 w-12 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                <path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM11 15H13V17H11V15ZM13 13.3551V14H11V12.5C11 11.9477 11.4477 11.5 12 11.5C12.8284 11.5 13.5 10.8284 13.5 10C13.5 9.17157 12.8284 8.5 12 8.5C11.2723 8.5 10.6656 9.01823 10.5288 9.70577L8.56731 9.31346C8.88637 7.70919 10.302 6.5 12 6.5C13.933 6.5 15.5 8.067 15.5 10"/>
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  </nav>
  </template>