import MosqueDonationSection from "@/components/Donaction";
import MosqueFaqAndVisitorSection from "@/components/FAQ";
import MosqueLocationAndFooter from "@/components/Footer";
import MosqueHeroSection from "@/components/Hero";
import MosqueImamsAndGovernance from "@/components/Imam&gorvorn";
import MosqueNoticeAndHadithSection from "@/components/MosqueNoticeAndHadithSection";
import MosqueServicesSection from "@/components/MosqueServicesSection";
import { getMosqueConfig } from "@/lib/mosqueConfigServer";

export default async function HomePage() {
  const config = await getMosqueConfig();
  const {
    identity,
    prayerTimes,
    sunrise,
    jumuah1,
    jumuah2,
    announcements,
    notices,
    servicesConfig,
    leadership,
    donation,
    faqSection,
    locationFooter,
  } = config;

  return (
    <main className="min-h-screen bg-[#050b09]">
      {/* 1. Full-Screen Hero + Live UK Time + Live API-Synced 5-Waqt Timetable */}
      <MosqueHeroSection
        mosqueName={identity.mosqueName}
        locationText={identity.locationText}
        heroImageUrl={identity.heroImageUrl}
        taglines={identity.taglines}
        prayerTimes={prayerTimes}
        sunriseTime={sunrise}
        jumuahTime={jumuah1}
        jumuah2Time={jumuah2}
      />



      {/* 3. UK Mosque Services, Madrasah & Janazah Care */}
      <MosqueServicesSection
        services={servicesConfig.items}
        autoSlideSeconds={servicesConfig.autoSlideSeconds}
        emergencyPhone={identity.janazahPhone || identity.phone}
      />

      {/* 2. Auto-Sliding Mosque Notice Board & Daily Hadith */}
      <MosqueNoticeAndHadithSection
        announcements={announcements}
        hadith={notices.hadith}
        autoSlideSeconds={notices.autoSlideSeconds}
        jumuahTime={jumuah1}
        charityNumber={identity.charityNumber}
      />

      {/* 4. Resident Imams & Board of Trustees */}
      <MosqueImamsAndGovernance
        imams={leadership.imams}
        trustees={leadership.trustees}
        charityNumber={identity.charityNumber}
      />

      {/* 5. FAQs & First-Time Visitor Etiquette */}
      <MosqueFaqAndVisitorSection
        faqs={faqSection.faqs}
        visitorSteps={faqSection.visitorSteps}
        officePhone={identity.phone}
        visitBookingHref={faqSection.visitBookingHref}
      />

      {/* 6. GBP Donation, UK Gift Aid & Large-Screen QR Code */}
      <MosqueDonationSection
        charityNumber={identity.charityNumber}
        accountName={donation.bank.accountName}
        sortCode={donation.bank.sortCode}
        accountNumber={donation.bank.accountNumber}
        donationUrl={donation.donationUrl}
        qrImageUrl={donation.qrImageUrl}
        presetAmounts={donation.presetAmounts}
        donationFunds={donation.donationFunds}
        tickerMessages={donation.tickerMessages}
      />

      {/* 7. UK Postcode, Parking Etiquette, Map & Footer */}
      <MosqueLocationAndFooter
        mosqueName={identity.mosqueName}
        streetAddress={identity.streetAddress}
        city={identity.city}
        postcode={identity.postcode}
        phone={identity.phone}
        email={identity.email}
        charityNumber={identity.charityNumber}
        parkingNoticeTitle={locationFooter.parkingNoticeTitle}
        parkingNoticeBody={locationFooter.parkingNoticeBody}
        carParkTitle={locationFooter.carParkTitle}
        carParkDetails={locationFooter.carParkDetails}
        transitTitle={locationFooter.transitTitle}
        transitDetails={locationFooter.transitDetails}
        accessibilityDetails={locationFooter.accessibilityDetails}
        openingHours={locationFooter.openingHours}
        googleMapsEmbedUrl={locationFooter.googleMapsEmbedUrl}
        directionsUrl={locationFooter.directionsUrl}
        whatsappUrl={locationFooter.whatsappUrl}
        quickLinks={locationFooter.quickLinks}
        policyLinks={locationFooter.policyLinks}
      />
    </main>
  );
}
