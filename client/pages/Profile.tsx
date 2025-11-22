import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Upload,
  Mail,
  Phone,
  MapPin,
  User,
  Shuffle,
  Save,
} from "lucide-react";
import {auth,db} from "../firebaseConfig" ;
import {doc, getDoc,setDoc,updateDoc} from "firebase/firestore" ;
import { updatePassword,updateEmail,linkWithCredential,EmailAuthCredential } from "firebase/auth";
import { EmailAuthProvider } from "firebase/auth/web-extension";






export default function Profile() {
  const navigate = useNavigate();
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("xyz@university.edu");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);
  const [loading, setLoading] = useState(true);
  const [avatarSeed, setAvatarSeed] = useState("");
  const [newpassword, setnewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  
  const avatarSeeds = [
  "Felix",
  "Luna",
  "Marco",
  "Nova",
  "Phoenix",
  "Sage",
  "Storm",
  "Vex"
  
];

  
    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (!user) return; 
      
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        
        setUsername(data.username|| "");
        setFirstName(data.firstName || "");
        setLastName(data.lastName || "");
        setEmail(data.email ||user.email || "");
        setPhone(data.phone || "");
        setAddress(data.address || "");
        setCity(data.city || "");
        setState(data.state || "");
        setZipCode(data.zipCode || "");
        setProfilePhoto(data.profilePhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.avatarSeed || avatarSeeds[0]}`);
        setAvatarSeed(data.avatarSeed || avatarSeeds[0]);
          
              
        } else {
          const newProfile={
            username:"",
            firstName:"",
            lastName:"",
            email:user.email || "",
            phone:"",
            address:"",
            city:"",
            state:"",
            zipCode:"",
            password:"",
            avatarSeed:avatarSeeds[0],
            createdAt:new Date()
          };
          await setDoc(docRef,newProfile);
          setAvatarSeed(newProfile.avatarSeed);
          setEmail(newProfile.email);
          setProfilePhoto(`https://api.dicebear.com/7.x/avataaars/svg?seed=${newProfile.avatarSeed}`);


        }  
        
          
        
          
        
         setLoading(false);
   
      };
    useEffect(() => {
      fetchProfile();
  }, []); 

  const handleSave = async(e:any) => {
    
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }
    if (newpassword !== confirmPassword) {
      alert("New Password and Confirm Password do not match.");
      return;
    }
    try {
    if (user.isAnonymous) {
      if (!email || !newpassword) {
      alert("Anonymous users cannot update profile information.Enter email and password to upgrade your account.");
      return;
    }
    try {
      const credential = EmailAuthProvider.credential(email, newpassword);
      await linkWithCredential(user, credential);
      setSuccessMessage("Account upgraded successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      
      alert("Failed to upgrade account. Please try again.");
      return;
    }
    }else {
    try {
      if (email !== user.email) {
        await updateEmail(user, email);
      }
      if (newpassword) {
        await updatePassword(user, newpassword);
      }
    } catch (error) {
      alert("Error updating authentication details: " + (error as Error).message);
      return;
    } 
  }

    
    const docRef = doc(db, "users", user.uid);
    const updatedData = {
      
      username,
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      state,
      zipCode,
      
      avatarSeed
    }; 
    await updateDoc(docRef, updatedData);

    setProfilePhoto(`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`);
    
    setIsEditing(false);
    setnewPassword("");
    setConfirmPassword("");
    setSuccessMessage("Profile updated successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  }
   catch (error) {
    alert("Error saving profile: " + (error as Error).message);
  }
    
    
    // In a real app, this would save to a backend
  };
  const handleCancel = async () => {
    // reload last-saved values and close edit mode
   fetchProfile();
    setnewPassword("");
    setConfirmPassword("");
    
    setIsEditing(false);
  };
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
        <p className="text-foreground/60 mt-4">Loading Profile...</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-4 sm:px-6">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
            <p className="text-sm text-foreground/60">
              Manage your personal information
            </p>
          </div>
        </div>
      </div>
      {successMessage && (
        <div className="max-w-4xl mx-auto mt-6 px-4 sm:px-6">
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">{successMessage}
            
            
          </div>
        </div>
      )}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <form onSubmit={handleSave}
       className="space-y-8">
          {/* Profile Photo Section */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Profile Photo
            </h2>

            <div className="flex flex-col gap-6">
              {/* Photo Preview */}
              <div className="flex flex-col sm:flex-row gap-8 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 rounded-2xl flex items-center justify-center text-white font-bold text-4xl mb-4 overflow-hidden border-4 border-primary/20">
                    {profilePhoto ? (
                      <img
                        src={profilePhoto}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        {(firstName.charAt(0) || "U") }
                      </div>
                    )}
                  </div>
                </div>  

                {/* Info */}
            <div className="flex-1">
              <p className="text-sm text-foreground/70 mb-2">
                A Tangy AVATAR is a fun and unique way to represent yourself online!
              </p>
            </div>  
          </div>

              {/* Avatar Selector */}
              {isEditing && (
                <div className="border-t border-border pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    
                    
                  </h3>
                  <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
                    {avatarSeeds.map((seed) => {
                      const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
                      return (
                        <button
                          key={seed}
                          type="button"
                          onClick={() =>{ setProfilePhoto(avatarUrl); setAvatarSeed(seed);}}
                          className="relative w-16 h-16 rounded-xl overflow-hidden border-3 transition-all hover:scale-110 cursor-pointer "
                          >
                            
                              
                              
                        
                      
                          
                        
                          <img
                            src={avatarUrl}
                            alt={seed}
                            className="w-full h-full object-cover bg-white"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
                
              )}
            </div>
          </div>  
          

          {/* Personal Information */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  <User className="w-4 h-4 inline mr-2" />
                  USERNAME
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>
              
              {/* First Name */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  <User className="w-4 h-4 inline mr-2" />
                  First Name
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  <User className="w-4 h-4 inline mr-2" />
                  Last Name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Set Password
            </h2>
            <div className= "space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  New Password </label>
                <input
                  type="password"
                  value={newpassword}
                  onChange={(e) => setnewPassword(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Confirm Password </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>
            </div>
          </div>


          {/* Contact Information */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Contact Information
            </h2>

            <div className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={!isEditing}
                  placeholder="+91 (555) 000-0000"
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              <MapPin className="w-5 h-5 inline mr-2" />
              Address
            </h2>

            <div className="space-y-6">
              {/* Street Address */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Street Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  disabled={!isEditing}
                  placeholder="123 Main Street"
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>

              {/* City, State, Zip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    disabled={!isEditing}
                    placeholder="New Delhi"
                    className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    State
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    disabled={!isEditing}
                    placeholder="NY"
                    className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    disabled={!isEditing}
                    placeholder="10001"
                    className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            {!isEditing ? (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex-1 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full text-lg hover:shadow-lg transition-all duration-300"
              >
                Edit Profile
              </button>
            ) : (
              <div className="flex flex-1 gap-4">
                <button
                  type="submit"
                  
                  className="flex-1 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full text-lg hover:shadow-lg transition-all duration-300"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick ={handleCancel}
                  className="flex-1 py-4 bg-muted text-foreground font-semibold rounded-full text-lg hover:bg-muted/80 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

function InputField({
  label,
  icon,
  value,
  setter,
  disabled,
  placeholder = "",
}: any) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-3">
        {icon}
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => setter(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        className="w-full px-4 py-3 border rounded-xl bg-input focus:ring-2 focus:ring-primary/50 disabled:opacity-50"/>
    </div>
  );
}