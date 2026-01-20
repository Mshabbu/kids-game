
import { AdMob, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob';
import { ADMOB_CONFIG } from '../constants';
import { Capacitor } from '@capacitor/core';

class AdService {
  private static instance: AdService;
  private isInitialized = false;
  private bannerVisible = false;

  private constructor() {}

  static getInstance() {
    if (!AdService.instance) {
      AdService.instance = new AdService();
    }
    return AdService.instance;
  }

  async initialize() {
    if (this.isInitialized || !Capacitor.isNativePlatform()) return;
    try {
      await AdMob.initialize({
        requestTrackingAuthorization: true,
      });
      this.isInitialized = true;
      // تحميل الإعلان البيني مسبقاً ليكون جاهزاً
      this.prepareInterstitial();
    } catch (e) {
      console.error('AdMob Init Error', e);
    }
  }

  async showBanner() {
    if (!navigator.onLine || !Capacitor.isNativePlatform() || this.bannerVisible) return;
    try {
      await AdMob.showBanner({
        adId: ADMOB_CONFIG.BANNER_ID,
        adSize: BannerAdSize.ADAPTIVE_BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        margin: 0,
        isTesting: false 
      });
      this.bannerVisible = true;
    } catch (e) {
      console.error('Banner Error', e);
    }
  }

  async hideBanner() {
    if (!Capacitor.isNativePlatform() || !this.bannerVisible) return;
    try {
      await AdMob.removeBanner();
      this.bannerVisible = false;
    } catch (e) {
      console.error('Hide Banner Error', e);
    }
  }

  async prepareInterstitial() {
    if (!navigator.onLine || !Capacitor.isNativePlatform()) return;
    try {
      await AdMob.prepareInterstitial({
        adId: ADMOB_CONFIG.INTERSTITIAL_ID,
        isTesting: false
      });
    } catch (e) {
      console.error('Prepare Interstitial Error', e);
    }
  }

  async showInterstitial() {
    if (!navigator.onLine || !Capacitor.isNativePlatform()) return;
    try {
      await AdMob.showInterstitial();
      // إعادة التجهيز للجولة القادمة
      this.prepareInterstitial();
    } catch (e) {
      this.prepareInterstitial();
    }
  }
}

export const adService = AdService.getInstance();
