import { toast } from 'sonner';

export const heistToast = {
  success: (message: string) => {
    const puns = [
      "The Mint is printing.",
      "Bella Ciao! Mission accomplished.",
      "Clean getaway.",
      "The Professor approves."
    ];
    const randomPun = puns[Math.floor(Math.random() * puns.length)];
    toast.success(randomPun, { description: message });
  },
  error: (message: string) => {
    toast.error("Alarm Tripped!", { description: message });
  },
  info: (message: string) => {
    toast.info("Intelligence Update", { description: message });
  }
};