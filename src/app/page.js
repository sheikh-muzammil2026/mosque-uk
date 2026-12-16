import MosqueDonationSection from "@/components/Donaction";
import MosqueFaqAndVisitorSection from "@/components/FAQ";
import MosqueLocationAndFooter from "@/components/Footer";
import MosqueHeroSection from "@/components/Hero";
import MosqueImamsAndGovernance from "@/components/Imam&gorvorn";
import MosqueNoticeAndHadithSection from "@/components/MosqueNoticeAndHadithSection";
import MosqueServicesSection from "@/components/MosqueServicesSection";
import { siteConfig, DEFAULT_DISPLAY_CONFIG } from "@/config/siteConfig";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#050b09]">
      {/* 1. Full-Screen Hero + Live UK Time + Live API-Synced 5-Waqt Timetable */}
      <MosqueHeroSection
        mosqueName={siteConfig.mosqueName}
        locationText={siteConfig.locationText}
        heroImageUrl={siteConfig.heroImageUrl}
        prayerTimes={DEFAULT_DISPLAY_CONFIG.prayerTimes}
        sunriseTime={DEFAULT_DISPLAY_CONFIG.sunrise}
        jumuahTime={DEFAULT_DISPLAY_CONFIG.jumuah1}
        jumuah2Time={DEFAULT_DISPLAY_CONFIG.jumuah2}
      />

      {/* 2. Auto-Sliding Mosque Notice Board & Daily Hadith */}
      <MosqueNoticeAndHadithSection />

      {/* 3. UK Mosque Services, Madrasah & Janazah Care */}
      <MosqueServicesSection emergencyPhone={siteConfig.phone} />


      <MosqueImamsAndGovernance />
      <MosqueFaqAndVisitorSection />

      {/* 4. GBP Donation, UK Gift Aid & Large-Screen QR Code */}
      <MosqueDonationSection
        charityNumber={siteConfig.charityNumber}
        accountName={siteConfig.bank.accountName}
        sortCode={siteConfig.bank.sortCode}
        accountNumber={siteConfig.bank.accountNumber}
        donationUrl={siteConfig.donationUrl}
        qrImageUrl={siteConfig.qrImageUrl}
      />
      {/* 5. UK Postcode, Parking Etiquette, Map & Footer */}
      <MosqueLocationAndFooter
        mosqueName={siteConfig.mosqueName}
        streetAddress={siteConfig.streetAddress}
        city={siteConfig.city}
        postcode={siteConfig.postcode}
        phone={siteConfig.phone}
        email={siteConfig.email}
        charityNumber={siteConfig.charityNumber}
      />
    </main>
  );
}
