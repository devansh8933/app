import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import {
 ArrowUpRight,
 Compass,
 Plane,
 Hotel,
 Car,
 Map,
 Heart,
 Camera
} from "lucide-react";
import { SERVICES } from "@/data/content";

export default function ServicesSection() {
@@ -30,7 +39,17 @@ export default function ServicesSection() {

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {SERVICES.map((s, i) => {
            const iconMap = {
 Plane,
 Hotel,
 Car,
 Map,
 Heart,
 Camera,
 Compass
};

const Icon = iconMap[s.icon] || Compass;
            return (
              <Link
                key={s.slug}
