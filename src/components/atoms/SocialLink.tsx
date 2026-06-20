import { Social } from "@/types";
import { cn } from "@/utils/cn";
// Import the specific icons you need from simple-icons
import { Globe } from "lucide-react"; // Keep this for the "website" icon

// Import Bootstrap Icons as React components
import { 
  BsWhatsapp, 
  BsInstagram, 
  BsTwitterX, // Bootstrap uses "TwitterX" for the new X logo
  BsEnvelope, 
  BsLinkedin 
} from "react-icons/bs";
// Note: You'll need to install react-icons too if you haven't already:
// npm install react-icons

// If you prefer using the icon font instead of React components:
// import 'bootstrap-icons/font/bootstrap-icons.css';
// Then use <i className="bi bi-whatsapp"></i>

const icons: Record<Social["platform"], React.ReactNode> = {
  whatsapp: <BsWhatsapp size={16} />,
  instagram: <BsInstagram size={16} />,
  twitter: <BsTwitterX size={16} />, // For the new X/Twitter logo
  // Or use BsTwitter if you prefer the old bird logo
  email: <BsEnvelope size={16} />,
  website: <Globe size={16} />, // Keep from lucide-react
  linkedin: <BsLinkedin size={16} />,
};


interface SocialLinkProps {
  social: Social;
  showLabel?: boolean;
  className?: string;
}

export function SocialLink({ social, showLabel = true, className }: SocialLinkProps) {
  return (
    <a // Added the missing <a> tag
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 text-sm text-muted-foreground",
        "hover:text-foreground transition-colors",
        className
      )}
    >
      {icons[social.platform]}
      {showLabel && <span>{social.handle}</span>}
    </a>
  );
}