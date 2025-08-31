import React, { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { cn } from "../lib/utils";
import { CreditCard, Heart } from "lucide-react";
import { useToast } from "../hooks/use-toast";

const DonationWidget = ({ projectId, projectName }) => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isMonthly, setIsMonthly] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const amounts = [50, 100, 250, 500];

  const handleDonate = async () => {
    const amount = customAmount ? parseFloat(customAmount) : selectedAmount;

    if (!amount || amount <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please select or enter a valid donation amount.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    // Simulate PayPal integration
    // In production, this would call your PayPal API
    setTimeout(() => {
      toast({
        title: "Redirecting to PayPal",
        description: `Processing ${
          isMonthly ? "monthly" : "one-time"
        } donation of $${amount} for ${projectName}`,
      });

      // In production, redirect to PayPal with project details
      console.log("PayPal integration:", {
        amount,
        projectId,
        projectName,
        type: isMonthly ? "monthly" : "one-time",
      });

      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-xl shadow-medium p-6 space-y-6">
      <div className="text-center space-y-2">
        <h3 className="font-serif text-2xl font-bold text-foreground">
          {t.donation.title}
        </h3>
        <div className="flex items-center justify-center space-x-1">
          <Heart className="w-5 h-5 text-gold fill-gold animate-pulse" />
          <span className="text-muted-foreground">
            Every dollar makes a difference
          </span>
        </div>
      </div>

      {/* Donation Type Toggle */}
      <div className="flex rounded-lg bg-muted p-1">
        <button
          onClick={() => setIsMonthly(false)}
          className={cn(
            "flex-1 py-2 px-4 rounded-md font-medium transition-all duration-300",
            !isMonthly
              ? "bg-white text-ocean shadow-soft"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {t.donation.oneTime}
        </button>
        <button
          onClick={() => setIsMonthly(true)}
          className={cn(
            "flex-1 py-2 px-4 rounded-md font-medium transition-all duration-300",
            isMonthly
              ? "bg-white text-ocean shadow-soft"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {t.donation.monthly}
        </button>
      </div>

      {/* Amount Selection */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {amounts.map((amount) => (
            <button
              key={amount}
              onClick={() => {
                setSelectedAmount(amount);
                setCustomAmount("");
              }}
              className={cn(
                "py-3 px-4 rounded-lg border-2 font-semibold transition-all duration-300",
                selectedAmount === amount && !customAmount
                  ? "border-ocean bg-ocean/10 text-ocean transform scale-105"
                  : "border-border hover:border-ocean/50 text-foreground"
              )}
            >
              ${amount}
            </button>
          ))}
        </div>

        {/* Custom Amount */}
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
            $
          </span>
          <input
            type="number"
            placeholder={t.donation.other}
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setSelectedAmount(0);
            }}
            className="w-full pl-10 pr-4 py-3 border-2 border-border rounded-lg focus:border-ocean focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Donate Button */}
      <button
        onClick={handleDonate}
        disabled={isProcessing}
        className={cn(
          "w-full btn-donate flex items-center justify-center space-x-2",
          isProcessing && "opacity-50 cursor-not-allowed"
        )}
      >
        <CreditCard className="w-5 h-5" />
        <span>{isProcessing ? "Processing..." : t.donation.button}</span>
      </button>

      {/* Security Note */}
      <p className="text-xs text-center text-muted-foreground">
        Your donation is secure and processed through PayPal's encrypted
        platform
      </p>
    </div>
  );
};

export default DonationWidget;
