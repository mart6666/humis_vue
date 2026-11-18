import { createRouter, createWebHistory } from 'vue-router'

import HumisHomepage from "@/views/HumisHomepage.vue";
import AboutUs from '@/views/AboutUs.vue'
import ContactUs from "@/views/ContactUs.vue";
import FacultyandStaffLandingPage from "@/views/Faculty-and-staff/FacultyandStaffLandingPage.vue";
import FacultyListing from "@/views/Faculty-and-staff/FacultyListing.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HumisHomepage,
      meta: {
        prettyName: 'Home page',
        hideMe: true,
      }
    },
    {
      path: '/about',
      name: 'about',
      component: AboutUs,
      meta: {
        prettyName: 'About Us',
      }
    },
    {
      path: '/contact-us',
      name: 'contact-us',
      component: ContactUs,
      meta: {
        prettyName: 'Contact Us',
      }
    },
    {
      path: '/faculty-and-staff',
      name: 'faculty-and-staff',
      component: FacultyandStaffLandingPage,
      /* These are this page's (route's) child routes (or pages) */
      children: [
        {
          path: 'faculty-listing',
          name: 'faculty-listing',
          component: FacultyListing,
        },

        {
          path: 'new-faculty',
          name: 'new-faculty',
          component: NewFaculty,
        },
        {
          path: 'staff-listing',
          name: 'staff-listing',
          component: 'staff-listing',
        },
      ],
      meta: {
        prettyName: 'Faculty and Staff',
      }
    }
  ],
})

export default router