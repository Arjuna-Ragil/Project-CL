import { useState, useEffect, useRef } from 'react';
import { User, Mail, Shield, Camera, Save, Phone, MapPin, Send } from 'lucide-react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../features/auth/context/AuthContext';
import { LogOut } from 'lucide-react';
import { profileService } from '../features/profile/services/profileService';

export default function Profile() {
    const { logout } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        first_name: '',
        last_name: '',
        phone_number: '',
        country: '',
        tele_username: '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        profile_url: '',
    });
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const user = await profileService.getUser();
                setFormData(prev => ({
                    ...prev,
                    username: user.username,
                    email: user.email,
                    first_name: user.first_name || '',
                    last_name: user.last_name || '',
                    phone_number: user.phone_number || '',
                    country: user.country || '',
                    tele_username: user.tele_username || '',
                    profile_url: user.profile_url || '',
                }));
            } catch (error) {
                console.error("Failed to fetch user:", error);
            }
        };
        fetchUser();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await profileService.updateUser({
                first_name: formData.first_name,
                last_name: formData.last_name,
                phone_number: formData.phone_number,
                country: formData.country,
                tele_username: formData.tele_username,
            });
            alert("Profile updated successfully");
        } catch (error) {
            console.error("Failed to update profile:", error);
            alert("Failed to update profile");
        } finally {
            setIsLoading(false);
        }
    };

    const handleImageClick = () => {
        fileInputRef.current?.click();
    };

    const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Optional: specific max size check or type check
        if (file.size > 5 * 1024 * 1024) { // 5MB limit example
            alert("File size too large (max 5MB)");
            return;
        }

        try {
            // Optimistic UI update or loading state could go here
            const url = await profileService.uploadAvatar(file);
            setFormData(prev => ({ ...prev, profile_url: url }));
        } catch (error) {
            console.error("Failed to upload avatar:", error);
            alert("Failed to upload avatar");
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 min-h-screen flex flex-col justify-center">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Profile Settings</h1>
                <p className="text-slate-500 mt-2">Manage your account settings and preferences.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column - Profile Card */}
                <div className="md:col-span-1 space-y-6">
                    <Card className="flex flex-col items-center text-center p-8">
                        <div
                            className="relative group cursor-pointer mb-4"
                            onClick={handleImageClick}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                            <div className="w-32 h-32 rounded-full bg-indigo-100 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden relative">
                                {formData.profile_url ? (
                                    <img
                                        src={formData.profile_url}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-4xl font-bold text-indigo-600">
                                        {formData.username.charAt(0).toUpperCase()}
                                    </span>
                                )}
                            </div>
                            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                <Camera className="text-white w-8 h-8" />
                            </div>
                        </div>
                        <h2 className="text-xl font-bold text-slate-900">{formData.username}</h2>
                        <p className="text-slate-500 text-sm">Administrator</p>
                    </Card>

                    <div className="bg-indigo-50/50 rounded-xl p-6 border border-indigo-100 text-slate-600 space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-lg shadow-sm">
                                <User className="w-4 h-4 text-indigo-600" />
                            </div>
                            <span className="text-sm font-medium">Personal Information</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-lg shadow-sm">
                                <Shield className="w-4 h-4 text-indigo-600" />
                            </div>
                            <span className="text-sm font-medium">Security & Privacy</span>
                        </div>

                        <Button
                            variant="danger"
                            className="w-full justify-center p-2 px-5"
                            onClick={logout}
                            icon={<LogOut className="w-4 h-4" />}
                        >
                            Sign Out
                        </Button>
                    </div>
                </div>

                {/* Right Column - Edit Form */}
                <div className="md:col-span-2">
                    <Card className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-6">
                                <div className="border-b border-slate-100 pb-4 mb-4">
                                    <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                        <User className="w-5 h-5 text-indigo-600" />
                                        Basic Information
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="First Name"
                                        name="first_name"
                                        value={formData.first_name}
                                        onChange={handleChange}
                                        placeholder="First Name"
                                    />
                                    <Input
                                        label="Last Name"
                                        name="last_name"
                                        value={formData.last_name}
                                        onChange={handleChange}
                                        placeholder="Last Name"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        label="Phone Number"
                                        name="phone_number"
                                        value={formData.phone_number}
                                        onChange={handleChange}
                                        placeholder="Phone Number"
                                        icon={<Phone className="w-4 h-4" />}
                                    />
                                    <Input
                                        label="Country"
                                        name="country"
                                        value={formData.country}
                                        onChange={handleChange}
                                        placeholder="Country"
                                        icon={<MapPin className="w-4 h-4" />}
                                    />
                                </div>

                                <div className="grid grid-cols-1 gap-6">
                                    <Input
                                        label="Username"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        placeholder="Enter your username"
                                        readOnly
                                        className="bg-slate-50"
                                    />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Input
                                            label="Email Address"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="name@example.com"
                                            icon={<Mail className="w-4 h-4" />}
                                            readOnly
                                            className="bg-slate-50"
                                        />
                                        <Input
                                            label="Telegram Username"
                                            name="tele_username"
                                            value={formData.tele_username}
                                            onChange={handleChange}
                                            placeholder="@username"
                                            icon={<Send className="w-4 h-4" />}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6 pt-6">
                                <div className="border-b border-slate-100 pb-4 mb-4">
                                    <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                        <Shield className="w-5 h-5 text-indigo-600" />
                                        Security
                                    </h3>
                                </div>

                                <div className="space-y-4">
                                    <Input
                                        label="Current Password"
                                        name="currentPassword"
                                        type="password"
                                        value={formData.currentPassword}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                    />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="New Password"
                                            name="newPassword"
                                            type="password"
                                            value={formData.newPassword}
                                            onChange={handleChange}
                                            placeholder="••••••••"
                                        />
                                        <Input
                                            label="Confirm New Password"
                                            name="confirmPassword"
                                            type="password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 flex items-center justify-end gap-3">
                                <Button type="button" variant="ghost" className='px-8 p-2'>Cancel</Button>
                                <Button
                                    type="submit"
                                    isLoading={isLoading}
                                    className="px-8 p-2"
                                    icon={<Save className="w-4 h-4" />}
                                >
                                    Save Changes
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            </div>
        </div >
    );
}
