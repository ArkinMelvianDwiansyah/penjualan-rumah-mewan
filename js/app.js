/**
 * Hearthaven Alpine.js Application Controller
 * Powers navigation state, hero 3D villa showcase, property search & filtering,
 * advisor showcase slider, FAQ categories/accordion, modals, and validated forms.
 */

function hearthavenApp() {
  const data = window.HEARTHAVEN_DATA;

  return {
    // Data bindings
    stats: data.stats,
    heroTags: data.heroTags,
    categories: data.categories,
    locations: data.locations,
    budgets: data.budgets,
    properties: data.properties,
    experts: data.experts,
    faqCategories: data.faqCategories,
    faqs: data.faqs,

    // Navigation & layout state (matches exact top-to-bottom DOM section order)
    navItems: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'properties', label: 'Properties' },
      { id: 'experts', label: 'Experts' },
      { id: 'testimonials', label: 'Reviews' },
      { id: 'faq', label: 'FAQ' }
    ],
    isScrolled: false,
    mobileMenuOpen: false,
    activeNav: 'home',
    navPillStyle: 'opacity: 0; width: 0px; transform: translate3d(0px, 0, 0);',
    isProgrammaticScroll: false,
    navLockTimer: null,
    scrollRafPending: false,

    // Hero 3D Interactive Mode
    hero3dActive: false,
    hero3dRotating: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    hero3dSunset: false,
    heroViewer: null,

    // Hero Search & Property Filter State
    listingMode: 'Buy',
    searchLocation: 'All Locations',
    searchType: 'All Properties',
    searchBudget: 'all',
    activeCategory: 'All Properties',
    hasActiveSearch: false,

    // Advisor Showcase State
    activeExpertIndex: 0,

    // FAQ State
    activeFaqCategory: 'All',
    activeFaqId: 1,
    showAllFaqs: false,

    // Modals & Interactive Details
    selectedProperty: null,
    propertyModalTab: 'photo',
    modalViewer: null,
    modal3dRotating: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    modal3dSunset: false,
    downPaymentPct: 20,
    interestRate: 6.25,
    tourRequestSent: false,

    storyModalOpen: false,
    consultModalOpen: false,
    consultForm: {
      name: '',
      email: '',
      phone: '',
      advisor: 'Marcus Vance',
      interest: 'Buying a Home',
      message: ''
    },
    consultError: '',
    consultSubmitting: false,

    // Newsletter State
    newsletterEmail: '',
    newsletterError: '',
    newsletterSuccess: false,

    // Toast Notification
    toastVisible: false,
    toastMessage: '',
    toastTimer: null,

    init() {
      const handleScrollTick = () => {
        this.scrollRafPending = false;
        this.isScrolled = window.scrollY > 36;
        if (!this.isProgrammaticScroll) {
          this.updateActiveSection();
        }
      };

      const onScroll = () => {
        if (this.scrollRafPending) return;
        this.scrollRafPending = true;
        requestAnimationFrame(handleScrollTick);
      };

      // Release programmatic scroll lock immediately if user takes over with wheel or touch
      const unlockOnUserInput = () => {
        if (this.isProgrammaticScroll) {
          this.isProgrammaticScroll = false;
          if (this.navLockTimer) clearTimeout(this.navLockTimer);
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('wheel', unlockOnUserInput, { passive: true });
      window.addEventListener('touchstart', unlockOnUserInput, { passive: true });
      window.addEventListener('resize', () => this.updateNavIndicator(), { passive: true });

      this.$nextTick(() => {
        handleScrollTick();
        this.updateNavIndicator();
      });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this.updateNavIndicator());
      }
    },

    updateNavIndicator() {
      const nav = this.$refs.desktopNav;
      if (!nav) return;
      const activeEl = nav.querySelector(`[data-nav-id="${this.activeNav}"]`);
      if (!activeEl) return;

      const x = activeEl.offsetLeft;
      const w = activeEl.offsetWidth;
      if (w > 0) {
        this.navPillStyle = `opacity: 1; width: ${w}px; transform: translate3d(${x}px, 0, 0);`;
      }
    },

    navigateTo(sectionId, event) {
      if (event) {
        event.preventDefault();
        // Keep keyboard focus rings intact; clear focus ring only on pointer clicks
        if (event.detail > 0 && event.currentTarget) {
          event.currentTarget.blur();
        }
      }

      this.mobileMenuOpen = false;
      this.activeNav = sectionId;
      this.updateNavIndicator();

      // Lock scroll-spy while smooth-scrolling so the active pill never bounces through intermediate tabs
      this.isProgrammaticScroll = true;
      if (this.navLockTimer) clearTimeout(this.navLockTimer);

      const releaseLock = () => {
        this.isProgrammaticScroll = false;
        this.isScrolled = window.scrollY > 36;
        this.updateNavIndicator();
      };

      // Safety fallback timeout in case scroll finishes early or is interrupted
      this.navLockTimer = setTimeout(releaseLock, 1050);

      if (window.hearthavenScrollTo) {
        window.hearthavenScrollTo('#' + sectionId, () => {
          if (this.navLockTimer) clearTimeout(this.navLockTimer);
          setTimeout(releaseLock, 80);
        });
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },

    updateActiveSection() {
      const probeY = window.scrollY + 180;
      let nextActive = this.navItems[0].id;

      // If near the bottom of the document, highlight the last nav section cleanly
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        nextActive = this.navItems[this.navItems.length - 1].id;
      } else {
        for (let i = this.navItems.length - 1; i >= 0; i--) {
          const item = this.navItems[i];
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= probeY) {
            nextActive = item.id;
            break;
          }
        }
      }

      if (this.activeNav !== nextActive) {
        this.activeNav = nextActive;
        this.updateNavIndicator();
      }
    },

    // --- Hero 3D Villa Toggle ---
    toggleHero3D() {
      this.hero3dActive = !this.hero3dActive;
      if (this.hero3dActive) {
        this.$nextTick(() => {
          const mount = document.getElementById('hero-3d-stage');
          if (mount && !this.heroViewer && window.Hearthaven3DViewer) {
            this.heroViewer = new window.Hearthaven3DViewer(mount, {
              preset: 'villa',
              autoRotate: this.hero3dRotating,
              sunset: this.hero3dSunset
            });
          } else if (this.heroViewer) {
            this.heroViewer.handleResize();
          }
        });
      }
    },

    toggleHero3DRotation() {
      if (!this.heroViewer) return;
      this.hero3dRotating = this.heroViewer.toggleAutoRotate();
    },

    toggleHero3DLighting() {
      if (!this.heroViewer) return;
      this.hero3dSunset = this.heroViewer.toggleLighting();
    },

    resetHero3DView() {
      if (this.heroViewer) this.heroViewer.resetView();
    },

    // --- Search & Property Filtering ---
    selectHeroTag(tag) {
      if (tag === 'Villa') {
        this.activeCategory = 'Villa';
        this.searchType = 'Villa';
      } else {
        this.activeCategory = 'All Properties';
        this.searchType = 'All Properties';
      }
      this.hasActiveSearch = true;
      this.scrollTo('#properties');
      this.showToast(`Showing curated ${tag.toLowerCase()} architectural residences`);
    },

    applyHeroSearch() {
      this.activeCategory = this.searchType;
      this.hasActiveSearch = true;
      this.scrollTo('#properties');
      const count = this.filteredProperties.length;
      this.showToast(
        count > 0
          ? `Found ${count} matching ${count === 1 ? 'property' : 'properties'} for ${this.listingMode.toLowerCase()}`
          : 'No exact match found. Try broadening your filters below.'
      );
    },

    setCategory(category) {
      this.activeCategory = category;
      this.searchType = category;
    },

    resetFilters() {
      this.listingMode = 'Buy';
      this.searchLocation = 'All Locations';
      this.searchType = 'All Properties';
      this.searchBudget = 'all';
      this.activeCategory = 'All Properties';
      this.hasActiveSearch = false;
      this.showToast('All property filters cleared');
    },

    get filteredProperties() {
      const budgetObj = this.budgets.find((b) => b.id === this.searchBudget) || this.budgets[0];

      return this.properties.filter((item) => {
        const matchCategory = this.activeCategory === 'All Properties' || item.category === this.activeCategory;
        const matchLocation = this.searchLocation === 'All Locations' || item.location === this.searchLocation;
        const matchBudget = item.price >= budgetObj.min && item.price <= budgetObj.max;
        const matchListing =
          !this.hasActiveSearch ||
          this.listingMode === 'Sell' ||
          item.listingType === this.listingMode;

        return matchCategory && matchLocation && matchBudget && matchListing;
      });
    },

    // --- Property Detail + 3D Modal ---
    openPropertyModal(property, startTab = 'photo') {
      this.selectedProperty = property;
      this.propertyModalTab = startTab;
      this.tourRequestSent = false;
      this.downPaymentPct = 20;
      document.body.style.overflow = 'hidden';

      if (startTab === '3d') {
        this.mountModal3D(property.preset3d);
      }
    },

    switchPropertyTab(tab) {
      this.propertyModalTab = tab;
      if (tab === '3d' && this.selectedProperty) {
        this.mountModal3D(this.selectedProperty.preset3d);
      }
    },

    mountModal3D(preset) {
      this.$nextTick(() => {
        const mount = document.getElementById('modal-3d-stage');
        if (!mount || !window.Hearthaven3DViewer) return;

        if (this.modalViewer) {
          this.modalViewer.destroy();
          this.modalViewer = null;
        }
        this.modalViewer = new window.Hearthaven3DViewer(mount, {
          preset: preset || 'villa',
          autoRotate: this.modal3dRotating,
          sunset: this.modal3dSunset
        });
      });
    },

    toggleModal3DRotation() {
      if (!this.modalViewer) return;
      this.modal3dRotating = this.modalViewer.toggleAutoRotate();
    },

    toggleModal3DLighting() {
      if (!this.modalViewer) return;
      this.modal3dSunset = this.modalViewer.toggleLighting();
    },

    closePropertyModal() {
      this.selectedProperty = null;
      if (this.modalViewer) {
        this.modalViewer.destroy();
        this.modalViewer = null;
      }
      this.restoreBodyScroll();
    },

    get estimatedMonthlyPayment() {
      if (!this.selectedProperty) return '$0';
      const principal = this.selectedProperty.price * (1 - this.downPaymentPct / 100);
      const monthlyRate = this.interestRate / 100 / 12;
      const n = 360; // 30-year fixed
      const payment =
        (principal * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
        (Math.pow(1 + monthlyRate, n) - 1);
      return '$' + Math.round(payment).toLocaleString('en-US');
    },

    requestPrivateTour() {
      if (!this.selectedProperty) return;
      const title = this.selectedProperty.title;
      this.tourRequestSent = true;
      this.showToast(`Private tour request received for ${title}`);
    },

    // --- Advisors Showcase ---
    get activeExpert() {
      return this.experts[this.activeExpertIndex] || this.experts[0];
    },

    selectExpert(index) {
      this.activeExpertIndex = index;
    },

    prevExpert() {
      this.activeExpertIndex = (this.activeExpertIndex - 1 + this.experts.length) % this.experts.length;
    },

    nextExpert() {
      this.activeExpertIndex = (this.activeExpertIndex + 1) % this.experts.length;
    },

    openConsultModal(advisorName, topic) {
      if (advisorName) this.consultForm.advisor = advisorName;
      if (topic) this.consultForm.interest = topic;
      this.consultError = '';
      this.consultModalOpen = true;
      this.mobileMenuOpen = false;
      document.body.style.overflow = 'hidden';
    },

    closeConsultModal() {
      this.consultModalOpen = false;
      this.restoreBodyScroll();
    },

    submitConsultForm() {
      const { name, email } = this.consultForm;
      if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        this.consultError = 'Enter your full name and a valid email address so our advisor can reply.';
        return;
      }
      this.consultError = '';
      this.consultSubmitting = true;

      setTimeout(() => {
        this.consultSubmitting = false;
        const advisor = this.consultForm.advisor;
        this.consultForm.name = '';
        this.consultForm.email = '';
        this.consultForm.phone = '';
        this.consultForm.message = '';
        this.closeConsultModal();
        this.showToast(`Consultation requested with ${advisor}. Expect a reply within 2 business hours.`);
      }, 450);
    },

    // --- Client Case Study Modal ---
    openStoryModal() {
      this.storyModalOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeStoryModal() {
      this.storyModalOpen = false;
      this.restoreBodyScroll();
    },

    // --- FAQ Filtering & Expansion ---
    setFaqCategory(cat) {
      this.activeFaqCategory = cat;
      const visible = this.visibleFaqs;
      if (visible.length && !visible.some((f) => f.id === this.activeFaqId)) {
        this.activeFaqId = visible[0].id;
      }
    },

    get filteredFaqs() {
      if (this.activeFaqCategory === 'All') return this.faqs;
      return this.faqs.filter((f) => f.category === this.activeFaqCategory);
    },

    get visibleFaqs() {
      if (this.showAllFaqs || this.activeFaqCategory !== 'All') {
        return this.filteredFaqs;
      }
      return this.filteredFaqs.slice(0, 6);
    },

    // --- Newsletter Validation ---
    submitNewsletter() {
      const email = this.newsletterEmail.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        this.newsletterError = 'Enter a valid email address to subscribe.';
        this.newsletterSuccess = false;
        return;
      }
      this.newsletterError = '';
      this.newsletterSuccess = true;
      this.newsletterEmail = '';
      this.showToast('Subscribed to Hearthaven weekly property briefs.');
    },

    // --- Global Helpers ---
    closeAllOverlays() {
      if (this.selectedProperty) this.closePropertyModal();
      if (this.consultModalOpen) this.closeConsultModal();
      if (this.storyModalOpen) this.closeStoryModal();
      if (this.mobileMenuOpen) this.mobileMenuOpen = false;
    },

    restoreBodyScroll() {
      if (!this.selectedProperty && !this.consultModalOpen && !this.storyModalOpen) {
        document.body.style.overflow = '';
      }
    },

    scrollTo(selector) {
      const cleanId = selector.replace(/^#/, '');
      if (this.navItems.some((item) => item.id === cleanId)) {
        this.navigateTo(cleanId);
        return;
      }
      this.mobileMenuOpen = false;
      if (window.hearthavenScrollTo) {
        window.hearthavenScrollTo(selector);
      } else {
        const el = document.querySelector(selector);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },

    showToast(message) {
      this.toastMessage = message;
      this.toastVisible = true;
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        this.toastVisible = false;
      }, 4200);
    }
  };
}
