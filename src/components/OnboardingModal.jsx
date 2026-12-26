import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ChefHat,
  UserCircle,
  Scan,
  Speaker,
  CheckCircle,
  Plus,
  X,
  AlertTriangle,
  Check,
  Star,
  Ban,
  Wind,
  Blend,
  Timer,
  Gauge,
  Cog,
  Flame,
  CookingPot,
  Soup,
  Thermometer,
  Zap,
  Utensils,
  Slice,
  CircleDot
} from "lucide-react";
import { resizeImage } from "../utils/formatters";

const FloatingInput = ({
  id,
  label,
  type = "text",
  value,
  onChange,
  maxLength,
  helperText
}) => (
  <div>
    <div className="relative">
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        placeholder=" "
        className="peer w-full px-3 pt-5 pb-2 bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 rounded-xl text-xs text-stone-900 dark:text-zinc-100 outline-none focus:border-emerald-600 dark:focus:border-emerald-500 transition-colors"
      />
      <label
        htmlFor={id}
        className="absolute left-3 top-3.5 text-xs text-stone-500 dark:text-zinc-400 pointer-events-none transition-all duration-150 origin-left peer-focus:top-1.5 peer-focus:text-[9px] peer-focus:font-bold peer-focus:uppercase peer-focus:text-emerald-700 dark:peer-focus:text-emerald-400 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[9px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase"
      >
        {label}
      </label>
    </div>
    {helperText && (
      <p className="text-[9px] text-stone-400 dark:text-zinc-500 mt-1 px-1">{helperText}</p>
    )}
  </div>
);

const DEFAULT_CUISINES = {
  American: 3,
  "Soul Food": 4,
  Mexican: 3,
  Italian: 3,
  Asian: 3,
  Indian: 3,
  Mediterranean: 3,
  Thai: 3,
  Caribbean: 3,
  French: 3,
  Chinese: 3,
  Greek: 3,
  German: 3,
  Filipino: 3,
  Japanese: 3
};

const COOKING_APPLIANCES = [
  "Air Fryer",
  "Slow Cooker",
  "Instant Pot",
  "Rice Cooker",
  "Sous Vide",
  "Grill",
  "Smoker",
  "Microwave",
  "Toaster"
];

const COOKWARE_AND_PREP = [
  "Wok",
  "Dutch Oven",
  "Cast Iron Skillet",
  "Blender",
  "Food Processor",
  "Stand Mixer",
  "Immersion Blender",
  "Mandoline",
  "Pizza Stone"
];

const ApplianceArtwork = ({ name, isSelected, isIgniting, onIgniteEnd }) => {
  const baseFill = isSelected ? "#A7F3D0" : "#E7E5E4";
  const accentFill = isSelected ? "#059669" : "#78716C";
  const stroke = isSelected ? "#065F46" : "#44403C";

  const renderActiveState = () => {
    switch (name) {
      case "Wok":
        return (
          <g className="pc-flame-ignite">
            <path
              d="M16 44C16 40.5 18.4 38.5 19.6 36.5C20.8 38.2 21.8 39 22.3 39C22.9 36.8 24 35.5 24 35.5C25.5 37.5 26.2 38.5 26.4 39.2C27.5 38.4 28.4 37.5 28.6 36.8C30.4 38.8 32 40.8 32 44Z"
              fill="#EA580C"
            />
            <path
              d="M21 44C21 41.8 22.7 40.2 24 38.8C25.3 40.2 27 41.8 27 44Z"
              fill="#FBBF24"
            />
          </g>
        );
      case "Cast Iron Skillet":
      case "Grill":
      case "Smoker":
        return (
          <g className="pc-flame-ignite">
            <path
              d="M17 44.5C17 41.8 19.5 39.8 24 39.8C28.5 39.8 31 41.8 31 44.5Z"
              fill="#EA580C"
            />
          </g>
        );
      case "Air Fryer":
      case "Toaster":
        return (
          <g className="pc-appliance-layer" data-active={isSelected ? "true" : "false"}>
            <circle cx="33" cy="14" r="2.2" fill="#10B981" />
          </g>
        );
      case "Blender":
      case "Stand Mixer":
      case "Food Processor":
      case "Immersion Blender":
        return (
          <g className="pc-appliance-layer" data-active={isSelected ? "true" : "false"}>
            <path
              d="M15 18L33 26"
              stroke="#10B981"
              strokeWidth="2"
              strokeLinecap="round"
              className="pc-stroke-draw"
            />
          </g>
        );
      case "Instant Pot":
      case "Slow Cooker":
      case "Rice Cooker":
      case "Dutch Oven":
      case "Sous Vide":
        return (
          <g className="pc-appliance-layer" data-active={isSelected ? "true" : "false"}>
            <path
              d="M18 9C18 6.5 20 5.5 20 4M24 8.5C24 6 26 5 26 3.5"
              stroke="#10B981"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
              className="pc-stroke-draw"
            />
          </g>
        );
      default:
        return (
          <g className="pc-appliance-layer" data-active={isSelected ? "true" : "false"}>
            <circle cx="24" cy="41" r="2.2" fill="#10B981" />
          </g>
        );
    }
  };

  const art = {
    "Air Fryer": (
      <>
        <rect x="11" y="6" width="26" height="36" rx="5" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <rect x="15" y="11" width="18" height="11" rx="2.5" fill={accentFill} />
        <rect x="15" y="27" width="18" height="10" rx="2.5" fill="#FFFFFF" fillOpacity="0.65" stroke={stroke} strokeWidth="1.6" />
        <line x1="19" y1="32" x2="29" y2="32" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    Blender: (
      <>
        <path d="M15 8H33L30 29H18L15 8Z" fill={baseFill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M32 12H38C38 19 34 22 31 22" fill="none" stroke={accentFill} strokeWidth="2.4" strokeLinecap="round" />
        <rect x="15" y="29" width="18" height="12" rx="3" fill={accentFill} stroke={stroke} strokeWidth="2" />
      </>
    ),
    "Slow Cooker": (
      <>
        <ellipse cx="24" cy="28" rx="15" ry="11" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <path d="M9 26C9 17 16 12 24 12C32 12 39 17 39 26Z" fill={accentFill} stroke={stroke} strokeWidth="2" />
        <circle cx="24" cy="10" r="3" fill={stroke} />
        <path d="M6 27H9M39 27H42" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
    "Instant Pot": (
      <>
        <rect x="12" y="14" width="24" height="27" rx="7" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <path d="M11 17C11 10 17 7 24 7C31 7 37 10 37 17Z" fill={accentFill} stroke={stroke} strokeWidth="2" />
        <rect x="21" y="4" width="6" height="4" rx="1.5" fill={stroke} />
        <rect x="17" y="24" width="14" height="9" rx="2" fill="#FFFFFF" fillOpacity="0.7" stroke={stroke} strokeWidth="1.5" />
      </>
    ),
    "Food Processor": (
      <>
        <rect x="12" y="31" width="24" height="10" rx="3" fill={accentFill} stroke={stroke} strokeWidth="2" />
        <path d="M13 15H35L33 31H15L13 15Z" fill={baseFill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="19" y="9" width="10" height="6" rx="2" fill={stroke} />
        <path d="M35 18H40V27H34" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
    Wok: (
      <>
        <path d="M6 21C6 33 14 39 24 39C34 39 42 33 42 21Z" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <path d="M6 21H42" stroke={accentFill} strokeWidth="4" strokeLinecap="round" />
        <line x1="39" y1="21" x2="46" y2="15" stroke={accentFill} strokeWidth="3.5" strokeLinecap="round" />
      </>
    ),
    "Stand Mixer": (
      <>
        <path d="M11 38H37V34H11V38ZM29 8H35V34H29V8ZM14 14H33V20H19L14 14Z" fill={accentFill} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        <path d="M13 23C13 30 18 34 24 34C30 34 35 30 35 23Z" fill={baseFill} stroke={stroke} strokeWidth="2" />
      </>
    ),
    "Dutch Oven": (
      <>
        <rect x="9" y="20" width="30" height="19" rx="6" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <path d="M10 21C10 15 16 12 24 12C32 12 38 15 38 21Z" fill={accentFill} stroke={stroke} strokeWidth="2" />
        <circle cx="24" cy="10" r="3" fill={stroke} />
        <path d="M5 24H9M39 24H43" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
      </>
    ),
    "Cast Iron Skillet": (
      <>
        <ellipse cx="21" cy="27" rx="13" ry="11" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <ellipse cx="21" cy="27" rx="8" ry="6" fill={accentFill} fillOpacity="0.45" />
        <line x1="33" y1="25" x2="44" y2="18" stroke={accentFill} strokeWidth="4.5" strokeLinecap="round" />
      </>
    ),
    "Rice Cooker": (
      <>
        <rect x="11" y="16" width="26" height="24" rx="7" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <path d="M12 18C12 12 17 9 24 9C31 9 36 12 36 18Z" fill={accentFill} stroke={stroke} strokeWidth="2" />
        <rect x="19" y="31" width="10" height="4" rx="1.5" fill={accentFill} />
      </>
    ),
    "Sous Vide": (
      <>
        <rect x="18" y="8" width="12" height="28" rx="5" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <rect x="16" y="12" width="16" height="9" rx="2.5" fill={accentFill} />
        <path d="M20 36L24 42L28 36" fill={accentFill} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
      </>
    ),
    Grill: (
      <>
        <path d="M10 23H38C38 32 32 37 24 37C16 37 10 32 10 23Z" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <path d="M11 21C11 13 17 9 24 9C31 9 37 13 37 21Z" fill={accentFill} stroke={stroke} strokeWidth="2" />
        <path d="M17 37L14 43M31 37L34 43M24 37V43" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
    Smoker: (
      <>
        <rect x="13" y="10" width="22" height="28" rx="4" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <rect x="13" y="10" width="22" height="7" rx="2" fill={accentFill} />
        <line x1="17" y1="24" x2="31" y2="24" stroke={stroke} strokeWidth="2" />
        <line x1="17" y1="30" x2="31" y2="30" stroke={stroke} strokeWidth="2" />
        <path d="M16 38L14 43M32 38L34 43" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
    Microwave: (
      <>
        <rect x="7" y="12" width="34" height="24" rx="4" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <rect x="11" y="16" width="18" height="16" rx="2" fill="#FFFFFF" fillOpacity="0.65" stroke={stroke} strokeWidth="1.6" />
        <rect x="32" y="17" width="6" height="6" rx="1.5" fill={accentFill} />
        <circle cx="35" cy="29" r="2.2" fill={accentFill} />
      </>
    ),
    Toaster: (
      <>
        <rect x="9" y="17" width="30" height="21" rx="5" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <path d="M16 17V11C16 9.5 20 9.5 20 11V17M28 17V11C28 9.5 32 9.5 32 11V17" fill="none" stroke={accentFill} strokeWidth="2.4" strokeLinecap="round" />
        <rect x="33" y="25" width="3" height="7" rx="1" fill={accentFill} />
      </>
    ),
    "Immersion Blender": (
      <>
        <rect x="19" y="6" width="10" height="20" rx="4" fill={accentFill} stroke={stroke} strokeWidth="2" />
        <path d="M21 26H27L30 41H18L21 26Z" fill={baseFill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
      </>
    ),
    Mandoline: (
      <>
        <rect x="10" y="11" width="28" height="26" rx="5" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <rect x="17" y="17" width="14" height="14" rx="2" fill={accentFill} fillOpacity="0.35" stroke={stroke} strokeWidth="1.8" />
        <line x1="20" y1="24" x2="28" y2="24" stroke={accentFill} strokeWidth="2.5" strokeLinecap="round" />
      </>
    ),
    "Pizza Stone": (
      <>
        <ellipse cx="24" cy="25" rx="17" ry="11" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
        <ellipse cx="24" cy="24" rx="12" ry="7" fill={accentFill} fillOpacity="0.3" />
        <circle cx="20" cy="23" r="2" fill={accentFill} />
        <circle cx="29" cy="25" r="2.2" fill={accentFill} />
        <circle cx="24" cy="27" r="1.8" fill={accentFill} />
      </>
    )
  };

  return (
    <svg
      viewBox="0 0 48 48"
      className="w-10 h-10 shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <g
        data-active={isSelected ? "true" : "false"}
        data-ignite={isSelected && isIgniting ? "true" : "false"}
        onAnimationEnd={onIgniteEnd}
      >
        {art[name] || (
          <>
            <rect x="10" y="18" width="28" height="20" rx="5" fill={baseFill} stroke={stroke} strokeWidth="2.2" />
            <path d="M12 19C12 13 18 11 24 11C30 11 36 13 36 19Z" fill={accentFill} />
          </>
        )}
        {renderActiveState()}
      </g>
    </svg>
  );
};

const OnboardingModal = ({
  isOpen,
  onClose,
  onSavePreferences,
  onAddToPantry,
  onScanReceipt,
  userId = "guest"
}) => {
  const draftKey = `pantry_chef_onboarding_draft_${userId}`;
  const [step, setStep] = useState(1);
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);
  const hasLoadedDraft = useRef(false);
  
  // Frame 2: Personal Info & Extended Metadata
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [name, setName] = useState(""); // Display / Chef Name
  const [email, setEmail] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [instagram, setInstagram] = useState("");
  const [tiktok, setTiktok] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);

  // Frame 3: Cooking Profile & Capabilities
  const [householdSize, setHouseholdSize] = useState("2 People");
  const [selectedDiets, setSelectedDiets] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState([]);
  const [cuisinePreferences, setCuisinePreferences] = useState({
    American: 3,
    "Soul Food": 4,
    Mexican: 3,
    Italian: 3,
    Asian: 3,
    Indian: 3,
    Mediterranean: 3,
    Thai: 3,          
    Caribbean: 3,     
    French: 3,
    Chinese: 3,
    Greek: 3,
    German: 3,
    Filipino: 3,
    Japanese: 3
  });

  // Step 5: Pantry Seeding
  const [addedStaples, setAddedStaples] = useState([]);
  const [activeCategoryTab, setActiveCategoryTab] = useState("Pantry & Grains");

  // Restore saved draft when modal opens
  useEffect(() => {
    if (!isOpen || hasLoadedDraft.current) return;
    hasLoadedDraft.current = true;
    try {
      const raw = localStorage.getItem(draftKey);
      if (raw) {
        const d = JSON.parse(raw);
        if (d.step) setStep(d.step);
        if (typeof d.firstName === "string") setFirstName(d.firstName);
        if (typeof d.lastName === "string") setLastName(d.lastName);
        if (typeof d.name === "string") setName(d.name);
        if (typeof d.email === "string") setEmail(d.email);
        if (typeof d.zipCode === "string") setZipCode(d.zipCode);
        if (d.profilePhoto) setProfilePhoto(d.profilePhoto);
        if (d.householdSize) setHouseholdSize(d.householdSize);
        if (Array.isArray(d.selectedDiets)) setSelectedDiets(d.selectedDiets);
        if (Array.isArray(d.selectedEquipment)) setSelectedEquipment(d.selectedEquipment);
        if (d.cuisinePreferences) setCuisinePreferences(d.cuisinePreferences);
        if (Array.isArray(d.addedStaples)) setAddedStaples(d.addedStaples);
        setDraftRestored(true);
      }
    } catch {
      // Ignore corrupt storage
    }
  }, [isOpen, draftKey]);

  // Compute exact changes for exit confirmation
  const changedSummary = useMemo(() => {
    const items = [];
    const profileFields = [];
    if (name.trim()) profileFields.push("Display Name");
    if (firstName.trim()) profileFields.push("First Name");
    if (lastName.trim()) profileFields.push("Last Name");
    if (zipCode.trim()) profileFields.push("Zip Code");
    if (email.trim()) profileFields.push("Email");
    if (profilePhoto) profileFields.push("Profile Photo");
    if (profileFields.length) items.push(`Profile: ${profileFields.join(", ")}`);

    if (householdSize !== "2 People" || selectedEquipment.length > 0) {
      const parts = [];
      if (householdSize !== "2 People") parts.push(`Household (${householdSize})`);
      if (selectedEquipment.length > 0) parts.push(`${selectedEquipment.length} appliance(s)`);
      items.push(`Your Kitchen: ${parts.join(", ")}`);
    }

    const cuisinesChanged = Object.keys(DEFAULT_CUISINES).filter(
      (k) => cuisinePreferences[k] !== DEFAULT_CUISINES[k]
    );
    if (selectedDiets.length > 0 || cuisinesChanged.length > 0) {
      const parts = [];
      if (selectedDiets.length > 0) parts.push(`${selectedDiets.length} diet(s)`);
      if (cuisinesChanged.length > 0) parts.push(`${cuisinesChanged.length} cuisine weight(s)`);
      items.push(`Your Taste: ${parts.join(", ")}`);
    }

    if (addedStaples.length > 0) {
      const preview = addedStaples.slice(0, 6).join(", ");
      const extra = addedStaples.length > 6 ? ` +${addedStaples.length - 6} more` : "";
      items.push(`Initial Pantry (${addedStaples.length}): ${preview}${extra}`);
    }
    return items;
  }, [name, firstName, lastName, zipCode, email, profilePhoto, householdSize, selectedEquipment, selectedDiets, cuisinePreferences, addedStaples]);

  // Auto-save draft whenever any field changes
  useEffect(() => {
    if (!isOpen || !hasLoadedDraft.current) return;
    if (changedSummary.length === 0 && step === 1) return;
    try {
      localStorage.setItem(
        draftKey,
        JSON.stringify({
          step,
          firstName,
          lastName,
          name,
          email,
          zipCode,
          profilePhoto,
          householdSize,
          selectedDiets,
          selectedEquipment,
          cuisinePreferences,
          addedStaples
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [isOpen, draftKey, changedSummary.length, step, firstName, lastName, name, email, zipCode, profilePhoto, householdSize, selectedDiets, selectedEquipment, cuisinePreferences, addedStaples]);

  const clearDraftAndClose = () => {
    try {
      localStorage.removeItem(draftKey);
    } catch {
      // Ignore
    }
    setShowDiscardConfirm(false);
    hasLoadedDraft.current = false;
    onClose();
  };

  const [ignitingEquipment, setIgnitingEquipment] = useState(null);

  const handleRequestClose = () => {
    if (changedSummary.length > 0) {
      setShowDiscardConfirm(true);
    } else {
      clearDraftAndClose();
    }
  };

  if (!isOpen) return null;

  const householdOptions = [
    { label: "Just Me", val: "1" },
    { label: "2 People", val: "2" },
    { label: "3-4 Family", val: "3-4" },
    { label: "5+ Group", val: "5+" },
  ];

  const dietsList = [
    "Vegetarian", "Vegan", "Gluten-Free", "Keto", "Paleo",
    "Nut-Free", "Dairy-Free", "Shellfish-Free", "Egg-Free", "Kosher", "Halal"
  ];

  const equipmentList = [
    "Air Fryer", "Blender", "Slow Cooker", "Instant Pot", "Food Processor",
    "Wok", "Stand Mixer", "Dutch Oven", "Cast Iron Skillet", "Rice Cooker",
    "Sous Vide", "Grill", "Smoker", "Microwave", "Toaster", "Immersion Blender", "Mandoline", "Pizza Stone"
  ];

  const categorizedStaples = {
    "Pantry & Grains": [
      { name: "Spaghetti (Dried)", base: "Spaghetti" },
      { name: "Penne Pasta", base: "Penne" },
      { name: "Jasmine Rice", base: "Jasmine Rice" },
      { name: "Basmati Rice", base: "Basmati Rice" },
      { name: "Arborio Rice", base: "Arborio Rice" },
      { name: "Rice Noodles", base: "Rice Noodles" },
      { name: "All-Purpose Flour", base: "Flour" },
      { name: "Masa Harina", base: "Masa Harina" },
      { name: "Bread Crumbs", base: "Bread Crumbs" },
    ],
    "Beans & Tomatoes": [
      { name: "Black Beans (Dried)", base: "Black Beans" },
      { name: "Black Beans (Canned)", base: "Black Beans" },
      { name: "Pinto Beans (Dried)", base: "Pinto Beans" },
      { name: "Pinto Beans (Canned)", base: "Pinto Beans" },
      { name: "Garbanzo Beans", base: "Garbanzo Beans" },
      { name: "Crushed Tomatoes (Canned)", base: "Crushed Tomatoes" },
      { name: "Tomato Paste", base: "Tomato Paste" },
    ],
    "Proteins & Dairy": [
      { name: "Ground Beef (70/30)", base: "Ground Beef" },
      { name: "Ground Beef (90/10)", base: "Ground Beef" },
      { name: "Chuck Roast", base: "Chuck Roast" },
      { name: "Ribeye Steak", base: "Ribeye Steak" },
      { name: "Chicken Breast / Thighs", base: "Chicken" },
      { name: "Pancetta", base: "Pancetta" },
      { name: "Italian Sausage", base: "Italian Sausage" },
      { name: "Shrimp", base: "Shrimp" },
      { name: "Salted Butter", base: "Butter" },
      { name: "Parmesan Cheese", base: "Parmesan" },
      { name: "Fresh Mozzarella", base: "Mozzarella" },
      { name: "Eggs", base: "Eggs" },
    ],
    "Produce & Aromatics": [
      { name: "Garlic (Fresh)", base: "Garlic" },
      { name: "Yellow/Red Onion", base: "Onion" },
      { name: "Shallots", base: "Shallots" },
      { name: "Fresh Basil", base: "Basil" },
      { name: "Fresh Ginger", base: "Ginger" },
      { name: "Limes", base: "Limes" },
      { name: "Lemons", base: "Lemons" },
      { name: "Fresh Cilantro", base: "Cilantro" },
      { name: "Jalapeños", base: "Jalapeños" },
    ],
    "Oils, Sauces & Condiments": [
      { name: "Extra Virgin Olive Oil", base: "Olive Oil" },
      { name: "Toasted Sesame Oil", base: "Sesame Oil" },
      { name: "Balsamic Vinegar", base: "Balsamic Vinegar" },
      { name: "Soy Sauce", base: "Soy Sauce" },
      { name: "Miso Paste", base: "Miso Paste" },
      { name: "Chili Crisp", base: "Chili Crisp" },
      { name: "Mayonnaise", base: "Mayonnaise" },
      { name: "Peanut Butter", base: "Peanut Butter" },
    ],
    "Baking & Spices": [
      { name: "Granulated Sugar", base: "Sugar" },
      { name: "Honey", base: "Honey" },
      { name: "Black Pepper", base: "Black Pepper" },
      { name: "Garlic Powder", base: "Garlic Powder" },
      { name: "Onion Powder", base: "Onion Powder" },
      { name: "Dried Oregano", base: "Dried Oregano" },
      { name: "Broth (Chicken/Beef/Veggie)", base: "Broth" },
    ]
  };

  const toggleEquipment = (item) => {
 setSelectedEquipment((prev) => {
 const willSelect = !prev.includes(item);
 setIgnitingEquipment(willSelect ? item : null);
 return willSelect ? [...prev, item] : prev.filter((i) => i !== item);
 });
 };

  const handleCycleCuisine = (cuisine) => {
    setCuisinePreferences((prev) => {
      const current = prev[cuisine] ?? 3;
      const next = current >= 5 ? 1 : current === 1 ? 3 : 5;
      return { ...prev, [cuisine]: next };
    });
  };

  const handleToggleStaple = (stapleItem) => {
    const canonicalName = stapleItem.base || stapleItem.name;
    setAddedStaples((prev) =>
      prev.includes(canonicalName)
        ? prev.filter((item) => item !== canonicalName)
        : [...prev, canonicalName]
    );
  };

  const handleFinish = () => {
    if (onAddToPantry && addedStaples.length > 0) {
      addedStaples.forEach((item) => onAddToPantry(item));
    }
    onSavePreferences({
      firstName,
      lastName,
      name: name.trim() || `${firstName} ${lastName}`.trim() || "Chef",
      email,
      zipCode,
      image: profilePhoto,
      avatar: profilePhoto,
      householdSize,
      diets: selectedDiets,
      equipment: selectedEquipment,
      cuisinePreferences
    });
    clearDraftAndClose();
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const resized = await resizeImage(file, 200);
      setProfilePhoto(resized);
    }
  };

  const stepTitles = {
    1: "Introduction",
    2: "Identity & Contact",
    3: "Your Kitchen",
    4: "Your Taste",
    5: "Initial Pantry"
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4 animate-in fade-in">
      <div className="relative bg-white dark:bg-[#161618] w-full max-w-lg rounded-3xl shadow-2xl border border-stone-200 dark:border-zinc-800 max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Unsaved Changes Confirmation Overlay */}
        {showDiscardConfirm && (
          <div className="absolute inset-0 bg-black/60 z-30 flex items-center justify-center p-5 animate-in fade-in">
            <div className="bg-white dark:bg-[#161618] border border-stone-200 dark:border-zinc-800 rounded-2xl p-5 w-full max-w-sm shadow-2xl space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900 dark:text-zinc-100">Discard unsaved changes?</h4>
                  <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
                    Closing now will clear the draft progress listed below:
                  </p>
                </div>
              </div>
              <ul className="bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-3 space-y-1.5 text-[11px] text-stone-700 dark:text-zinc-200 max-h-36 overflow-y-auto">
                {changedSummary.map((line, i) => (
                  <li key={i} className="leading-snug">• {line}</li>
                ))}
              </ul>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowDiscardConfirm(false)}
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl cursor-pointer transition-colors"
                >
                  Keep Editing
                </button>
                <button
                  type="button"
                  onClick={clearDraftAndClose}
                  className="py-2.5 px-4 bg-stone-100 dark:bg-zinc-800 hover:bg-stone-200 dark:hover:bg-zinc-700 text-rose-600 dark:text-rose-400 font-bold text-xs rounded-xl cursor-pointer transition-colors"
                >
                  Discard
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sticky Header & Progress Bar */}
        <div className="p-5 pb-3 border-b border-stone-200 dark:border-zinc-800 space-y-3 shrink-0 bg-white dark:bg-[#161618]">
          <div className="flex items-center justify-between gap-2">
            {step === 1 ? (
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-2xl">
                  <ChefHat className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-base text-stone-900 dark:text-zinc-100 leading-tight">Welcome to Pantry Chef</h3>
                  <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-wider">
                    Step {step} of 5 • {stepTitles[step]}
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-wider">
                  Step {step} of 5 • {stepTitles[step]}
                </p>
              </div>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRequestClose}
                className="text-xs font-bold text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100 cursor-pointer px-2.5 py-1 bg-stone-100 dark:bg-zinc-800 rounded-lg transition-colors"
              >
                Skip for now
              </button>
              <button
                type="button"
                onClick={handleRequestClose}
                className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 rounded-full cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="w-full bg-stone-100 dark:bg-zinc-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-emerald-600 dark:bg-emerald-500 h-full transition-all duration-300 ease-out"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>

          {draftRestored && (
            <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[10px] text-emerald-800 dark:text-emerald-200">
              <span className="font-semibold">Progress restored from your last session.</span>
              <button
                type="button"
                onClick={() => setDraftRestored(false)}
                className="font-bold underline cursor-pointer ml-2"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Middle Content */}
        <div className="p-5 overflow-y-auto flex-1">
          {/* STEP 1: Welcome & Core Purpose */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in text-center py-3">
              <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-200 dark:border-emerald-800">
                <ChefHat className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="font-black text-xl text-stone-900 dark:text-zinc-100 leading-tight">
                  Cook What You Already Own. Waste Less.
                </h4>
                <p className="text-xs text-stone-600 dark:text-zinc-300 leading-relaxed max-w-sm mx-auto">
                  Stop throwing groceries away and recover your food spend. In two quick minutes, we will match recipes, timers, and expiration alerts to your actual kitchen.
                </p>
              </div>
              <div className="p-3 bg-stone-50 dark:bg-zinc-900 rounded-2xl border border-stone-200 dark:border-zinc-800 text-[11px] text-stone-500 dark:text-zinc-400">
                Your progress auto-saves as you go, and you can adjust anything later in Settings Profile.
              </div>
            </div>
          )}

          {/* STEP 2: Identity & Contact (Public Group + Private Group with Floating Labels) */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="text-center">
                <h4 className="font-bold text-sm text-stone-900 dark:text-zinc-100">Identity & Contact</h4>
                <p className="text-xs text-stone-500 dark:text-zinc-400">Set up your public chef identity and private account details.</p>
              </div>

              {/* Group 1: Public Profile (Photo + Display Name) */}
              <div className="bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-2xl p-4 space-y-3">
                <p className="text-[9px] font-bold uppercase tracking-wider text-stone-400 dark:text-zinc-500 text-center">
                  Visible on your profile
                </p>
                <div className="flex flex-col items-center gap-2">
                  <label className="cursor-pointer group relative">
                    <div className="w-16 h-16 rounded-full bg-white dark:bg-[#161618] border-2 border-dashed border-stone-300 dark:border-zinc-700 group-hover:border-emerald-500 overflow-hidden flex items-center justify-center transition-colors">
                      {profilePhoto ? (
                        <img src={profilePhoto} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <UserCircle className="w-8 h-8 text-stone-400 dark:text-zinc-500" />
                      )}
                    </div>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                  <label className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold hover:underline cursor-pointer">
                    {profilePhoto ? "Change photo" : "Upload profile photo"}
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                </div>
                <FloatingInput
                  id="onboard-display-name"
                  label="Display Name (Chef Name)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              {/* Group 2: Private Account Details */}
              <div className="space-y-2.5">
                <p className="text-[9px] font-bold uppercase tracking-wider text-stone-400 dark:text-zinc-500 px-1">
                  Private account details
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <FloatingInput
                    id="onboard-first-name"
                    label="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                  <FloatingInput
                    id="onboard-last-name"
                    label="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="col-span-2">
                    <FloatingInput
                      id="onboard-email"
                      label="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <FloatingInput
                    id="onboard-zip"
                    label="Zip Code"
                    maxLength={5}
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                  />
                </div>
                <p className="text-[9px] text-stone-400 dark:text-zinc-500 px-1">
                  Email is strictly for login and alerts. Zip code helps estimate local grocery pricing.
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: Your Kitchen (Household & Equipment) */}
          {step === 3 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="text-center">
                <h4 className="font-bold text-sm text-stone-900 dark:text-zinc-100">Your Kitchen</h4>
                <p className="text-xs text-stone-500 dark:text-zinc-400 max-w-sm mx-auto">
                  Recipes scale to your headcount and prioritize tools you actually own.
                </p>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-500 dark:text-zinc-400 uppercase mb-2">
                  Household / Serving Size
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {householdOptions.map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setHouseholdSize(opt.label)}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition-all active:scale-95 cursor-pointer ${
                        householdSize === opt.label
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-stone-50 dark:bg-zinc-900 text-stone-700 dark:text-zinc-200 border-stone-200 dark:border-zinc-700 hover:bg-stone-100 dark:hover:bg-zinc-800"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] font-bold text-stone-500 dark:text-zinc-400 uppercase">
                    Cooking Equipment & Appliances
                  </label>
                  {selectedEquipment.length > 0 && (
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                      {selectedEquipment.length} selected
                    </span>
                  )}
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-stone-400 dark:text-zinc-500 uppercase tracking-wider">
                      Cooking Appliances
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                      {COOKING_APPLIANCES.map((eq) => {
                        const isSelected = selectedEquipment.includes(eq);
                        return (
                          <button
                            key={eq}
                            type="button"
                            onClick={() => toggleEquipment(eq)}
                            className={`relative min-h-[88px] p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-center transition-all active:scale-95 cursor-pointer ${
                              isSelected
                                ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                                : "bg-stone-50 dark:bg-zinc-900 border-stone-200 dark:border-zinc-700 text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800"
                            }`}
                          >
                            {isSelected && (
                              <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                                <Check className="w-2.5 h-2.5" />
                              </span>
                            )}
                            <ApplianceArtwork
                              name={eq}
                              isSelected={isSelected}
                              isIgniting={ignitingEquipment === eq}
                              onIgniteEnd={() => setIgnitingEquipment(prev => (prev === eq ? null : prev))}
                            />
                            <span className="text-[11px] font-bold leading-tight">{eq}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-stone-400 dark:text-zinc-500 uppercase tracking-wider">
                      Cookware & Prep Tools
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                      {COOKWARE_AND_PREP.map((eq) => {
                        const isSelected = selectedEquipment.includes(eq);
                        return (
                          <button
                            key={eq}
                            type="button"
                            onClick={() => toggleEquipment(eq)}
                            className={`relative min-h-[88px] p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-center transition-all active:scale-95 cursor-pointer ${
                              isSelected
                                ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                                : "bg-stone-50 dark:bg-zinc-900 border-stone-200 dark:border-zinc-700 text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800"
                            }`}
                          >
                            {isSelected && (
                              <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                                <Check className="w-2.5 h-2.5" />
                              </span>
                            )}
                            <ApplianceArtwork
                              name={eq}
                              isSelected={isSelected}
                              isIgniting={ignitingEquipment === eq}
                              onIgniteEnd={() => setIgnitingEquipment(prev => (prev === eq ? null : prev))}
                            />
                            <span className="text-[11px] font-bold leading-tight">{eq}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Your Taste (Diet & Cuisines) */}
          {step === 4 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="text-center">
                <h4 className="font-bold text-sm text-stone-900 dark:text-zinc-100">Your Taste</h4>
                <p className="text-xs text-stone-500 dark:text-zinc-400 max-w-sm mx-auto">
                  Set dietary guardrails and dial in the cuisines you cook most.
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] font-bold text-stone-500 dark:text-zinc-400 uppercase">
                    Dietary Preferences & Allergies
                  </label>
                  {selectedDiets.length > 0 && (
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                      {selectedDiets.length} selected
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {dietsList.map((d) => {
                    const isSelected = selectedDiets.includes(d);
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => toggleSelection(selectedDiets, setSelectedDiets, d)}
                        className={`h-11 px-3 rounded-xl border flex items-center justify-between gap-2 text-left transition-all active:scale-95 cursor-pointer ${
                          isSelected
                            ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                            : "bg-stone-50 dark:bg-zinc-900 border-stone-200 dark:border-zinc-700 text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800"
                        }`}
                      >
                        <span className="text-xs font-bold truncate">{d}</span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? "bg-emerald-600 border-emerald-600 text-white"
                              : "border-stone-300 dark:border-zinc-600"
                          }`}
                        >
                          {isSelected && <Check className="w-2.5 h-2.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[10px] font-bold text-stone-500 dark:text-zinc-400 uppercase">
                    Cuisine Preferences
                  </label>
                  <span className="text-[10px] text-stone-400 dark:text-zinc-500">
                    Tap once to love, twice to skip
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {Object.keys(cuisinePreferences).map((cuisine) => {
                    const weight = cuisinePreferences[cuisine] ?? 3;
                    const isLoved = weight >= 5;
                    const isSkipped = weight <= 1;
                    return (
                      <button
                        key={cuisine}
                        type="button"
                        onClick={() => handleCycleCuisine(cuisine)}
                        className={`h-11 px-2.5 rounded-xl border flex items-center justify-center gap-1.5 text-xs font-bold transition-all active:scale-95 cursor-pointer ${
                          isLoved
                            ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                            : isSkipped
                            ? "bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 line-through"
                            : "bg-stone-50 dark:bg-zinc-900 border-stone-200 dark:border-zinc-700 text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800"
                        }`}
                      >
                        {isLoved && <Star className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0 fill-current" />}
                        {isSkipped && <Ban className="w-3 h-3 text-rose-500 shrink-0" />}
                        <span className="truncate">{cuisine}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Stock Your Initial Pantry */}
          {step === 5 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="text-center space-y-1">
                <h4 className="font-bold text-sm text-stone-900 dark:text-zinc-100">Stock Your Initial Pantry</h4>
                <p className="text-xs text-stone-500 dark:text-zinc-400 leading-relaxed">
                  Tap staples to add them (tap again to remove). We save your batch when you finish setup.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <label className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-2.5 rounded-xl cursor-pointer flex flex-col items-center justify-center text-center hover:bg-emerald-100 dark:hover:bg-emerald-950/60 transition-colors">
                  <Scan className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mb-0.5" />
                  <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200">Import / Scan Receipt</span>
                  <span className="text-[9px] text-emerald-700 dark:text-emerald-400">Quick automated import</span>
                  <input type="file" capture="environment" onChange={onScanReceipt} className="hidden" />
                </label>

                <div className="bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 p-2.5 rounded-xl flex flex-col items-center justify-center text-center">
                  <Speaker className="w-4 h-4 text-stone-500 dark:text-zinc-400 mb-0.5" />
                  <span className="text-xs font-bold text-stone-700 dark:text-zinc-200">Add by Voice</span>
                  <span className="text-[9px] text-stone-400 dark:text-zinc-500">Available inside app</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex md:flex-wrap overflow-x-auto md:overflow-visible gap-1 pb-1 md:pb-0 scrollbar-hide border-b border-stone-200 dark:border-zinc-800">
                  {Object.keys(categorizedStaples).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategoryTab(cat)}
                      className={`px-3 py-1.5 text-[10px] md:text-xs font-bold whitespace-nowrap md:whitespace-normal rounded-lg transition-all cursor-pointer ${
                        activeCategoryTab === cat
                          ? "bg-emerald-600 text-white"
                          : "bg-stone-100 dark:bg-zinc-800 text-stone-600 dark:text-zinc-300 hover:bg-stone-200 dark:hover:bg-zinc-700"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="bg-stone-50 dark:bg-zinc-900 p-3 rounded-2xl border border-stone-200 dark:border-zinc-800 min-h-[130px] max-h-[175px] overflow-y-auto">
                  <div className="flex justify-between items-center mb-2 px-1">
                    <span className="text-[10px] font-bold text-stone-400 dark:text-zinc-500 uppercase">{activeCategoryTab}</span>
                    {addedStaples.length > 0 && (
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-full">
                        {addedStaples.length} Selected
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {categorizedStaples[activeCategoryTab].map((s) => {
                      const canonicalName = s.base || s.name;
                      const isAdded = addedStaples.includes(canonicalName);
                      return (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => handleToggleStaple(s)}
                          className={`px-2.5 py-1.5 rounded-xl text-[11px] font-medium border transition-all active:scale-95 cursor-pointer flex items-center gap-1 ${
                            isAdded
                              ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border-emerald-400 dark:border-emerald-700 font-bold"
                              : "bg-white dark:bg-[#161618] text-stone-700 dark:text-zinc-200 border-stone-200 dark:border-zinc-700 hover:bg-stone-100 dark:hover:bg-zinc-800"
                          }`}
                        >
                          {isAdded ? (
                            <CheckCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          ) : (
                            <Plus className="w-3 h-3 text-stone-400 shrink-0" />
                          )}
                          <span className="truncate max-w-[190px]">{s.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Live Added So Far Tray */}
              {addedStaples.length > 0 && (
                <div className="bg-white dark:bg-[#161618] border border-stone-200 dark:border-zinc-800 rounded-2xl p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                      Added So Far ({addedStaples.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setAddedStaples([])}
                      className="text-[10px] font-bold text-stone-400 hover:text-rose-500 cursor-pointer"
                    >
                      Clear all
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                    {addedStaples.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold text-emerald-800 dark:text-emerald-200"
                      >
                        {item}
                        <button
                          type="button"
                          onClick={() => setAddedStaples((prev) => prev.filter((x) => x !== item))}
                          className="text-emerald-600 dark:text-emerald-400 hover:text-rose-600 cursor-pointer"
                          aria-label={`Remove ${item}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sticky Footer Navigation */}
        <div className="p-4 border-t border-stone-200 dark:border-zinc-800 flex gap-2 shrink-0 bg-white dark:bg-[#161618]">
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="py-2.5 px-4 bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-200 font-bold text-xs rounded-xl hover:bg-stone-200 dark:hover:bg-zinc-700 cursor-pointer transition-colors"
            >
              ← Back
            </button>
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(5, s + 1))}
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white font-bold text-xs rounded-xl cursor-pointer transition-colors"
            >
              {step === 1
                ? "Get Started →"
                : step === 2
                ? "Next: Your Kitchen →"
                : step === 3
                ? "Next: Your Taste →"
                : "Next: Initial Pantry →"}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white font-bold text-xs rounded-xl active:scale-95 transition-all cursor-pointer"
            >
              Complete Setup & View Tailored Recipes
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;