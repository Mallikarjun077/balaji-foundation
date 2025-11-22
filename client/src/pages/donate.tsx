// @ts-nocheck
import type { FC } from "react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card } from "@/components/ui/card";
import { Heart, FileText } from "lucide-react";
import { ScrollNavigation } from "@/components/ScrollNavigation";
import qrCodeImage from "../../../attached_assets/generated_images/dummyqr.png";


interface InfoItem {
  label: string;
  value: string;
}

const organizationInfo: InfoItem[] = [
  { label: "Email", value: "contact@shreebalajifoundation.org.in" },
  { label: "Contact Numbers", value: "8087678977 / 8459485202" },
  { label: "Registration Date", value: "15/04/2015" },
  { label: "Registration Number", value: "MAH/435/2015/Pune" },
  { label: "F-number", value: "46390/Pune" },
  { label: "Registered Under CSR Certificate No", value: "CSR00029988" },
  { label: "Niti Aayog Registration Number", value: "MH/2022/0314583" },
  { label: "Registered under 12A & 80G (Income Tax Act)", value: "Yes" },
];



const bankDetails: InfoItem[] = [
  { label: "Account Holder Name", value: "SHREE BALAJI FOUNDATION" },
  { label: "Bank Name", value: "HDFC BANK" },
  { label: "Branch", value: "Bhandarkar Road" },
  { label: "Account Number", value: "50200070450294" },
  { label: "Account Type", value: "Current" },
  { label: "Branch Code", value: "0007" },
  { label: "IFSC Code", value: "HDFC0000007" },
  { label: "SWIFT Code", value: "HDFCINBB" },
];

const DonatePage: FC = () => {
  return (
    <PageLayout>
      <PageHero
        title="Partner With Us"
        subtitle="Support That Creates Real & Lasting Impact"
        tagline="Donate & Support"
        description="Your contribution helps us deliver healthcare, education, and community empowerment initiatives to those who need it most."
      />

      <AnimatedSection background="white">
        <div className="max-w-5xl mx-auto space-y-10">

        

          {/* ORGANIZATION DETAILS */}
          <Card className="p-8 border-2 hover-elevate">
            <h2 className="text-2xl font-bold mb-6">Organization Details</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {organizationInfo.map((item) => (
                <div key={item.label}>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">{item.value}</p>
                </div>
              ))}
            </div>
          </Card>

          

          {/* BANK DETAILS */}
          <Card className="p-8 border-2 hover-elevate">
            <h2 className="text-2xl font-bold mb-6">Bank Account Details</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {bankDetails.map((item) => (
                <div key={item.label}>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">{item.value}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8 border-2 hover-elevate">
  <h2 className="text-2xl font-bold mb-6">Quick Payment</h2>

  {/* UPI ID */}
  <div className="mb-6">
    <p className="text-sm text-gray-500 dark:text-gray-400">UPI ID</p>
    <p className="font-semibold text-gray-900 dark:text-gray-100">
      shreebalajifoundation@upi
    </p>
  </div>

  {/* QR Code Section */}
  <div className="flex flex-col items-center gap-4">
    <p className="text-sm text-gray-500 dark:text-gray-400">Scan to Pay</p>

    <img
      src={qrCodeImage}
      alt="UPI QR Code"
      className="w-48 h-48 object-contain border rounded-xl shadow-md bg-white p-2"
    />

   
  </div>
</Card>

        </div>
      </AnimatedSection>

      <ScrollNavigation />
    </PageLayout>
  );
};

export default DonatePage;
