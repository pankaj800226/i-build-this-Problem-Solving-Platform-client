import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LogOut,
    Menu,
    X,
    Activity,
    BriefcaseMedical,
    LayoutDashboard,
    User
} from 'lucide-react';

import logo from '../assets/logo.jpeg';
import LoginBtn from './ui/LoginBtn';

const Sidebar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const isActive = (path: string) => location.pathname === path;

    const menuItems = [
        { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={24} /> },
        { name: 'Profile', path: '/profile', icon: <User size={24} /> },
        { name: 'Hospitals', path: '/hospitals', icon: <Activity size={24} /> },
        { name: 'Doctors', path: '/doctors', icon: <BriefcaseMedical size={24} /> },
        { name: 'Total Booking', path: '/booking', icon: <Activity size={24} /> },
    ];

    const email = true;

    const navigate = useNavigate()

    const logOut = () => {
        navigate('/login')
    }

    return (
        <div>
            {email ? (
                <>
                    {/* ========================================================= */}
                    {/* MOBILE FLOATING MENU BUTTON                              */}
                    {/* ========================================================= */}
                    <button
                        onClick={() => setIsOpen(true)}
                        className="md:hidden fixed top-4 left-4 z-40 p-2.5 bg-white text-slate-700 shadow-md border border-slate-100 rounded-full cursor-pointer hover:bg-slate-50 transition-colors"
                        aria-label="Open menu"
                    >
                        <Menu size={24} />
                    </button>

                    {/* ========================================================= */}
                    {/* DESKTOP SIDEBAR                                           */}
                    {/* ========================================================= */}
                    <aside className="hidden md:flex flex-col fixed left-0 top-0 h-screen w-[72px] lg:w-[240px] border-r border-slate-100 bg-white p-3 pt-8 transition-all duration-300 z-40">
                        {/* Logo Section */}
                        <div className="mb-10 px-3">
                            <Link to="/" className="flex items-center gap-3">
                                <img width={40} height={40} className='rounded-full' src={logo} alt="Logo" />
                                <span className="hidden lg:block text-xl font-black tracking-tight italic">
                                    Hospital
                                </span>
                            </Link>
                        </div>

                        {/* Navigation Items */}
                        <nav className="flex-1 space-y-2">
                            {menuItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200 group active:scale-95 ${isActive(item.path)
                                        ? 'font-bold text-slate-900 bg-slate-50'
                                        : 'text-slate-600 hover:bg-slate-100'
                                        }`}
                                >
                                    <div className={`transition-transform duration-200 group-hover:scale-110 ${isActive(item.path) ? 'scale-105' : ''}`}>
                                        {item.icon}
                                    </div>
                                    <span className={`hidden lg:block text-[15px] ${isActive(item.path) ? 'font-bold' : 'font-medium'}`}>
                                        {item.name}
                                    </span>
                                </Link>
                            ))}
                        </nav>

                        {/* Logout Button */}
                        <button
                        onClick={logOut}
                        className="flex items-center gap-4 p-3 rounded-xl text-slate-600 hover:bg-slate-100 transition-all active:scale-95 cursor-pointer mt-auto">
                            <LogOut size={24} />
                            <span className="hidden lg:block font-medium">Logout</span>
                        </button>
                    </aside>

                    {/* ========================================================= */}
                    {/* MOBILE DRAWER OVERLAY & CONTAINER                         */}
                    {/* ========================================================= */}
                    {isOpen && (
                        <div
                            className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-xs z-50 transition-opacity"
                            onClick={() => setIsOpen(false)}
                        />
                    )}

                    {/* Sliding Drawer */}
                    <div className={`md:hidden fixed top-0 left-0 h-full w-64 bg-white z-50 p-4 shadow-xl transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                        {/* Drawer Header */}
                        <div className="flex items-center gap-3 h-14 border-b border-slate-50 mb-4 px-1">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full cursor-pointer"
                            >
                                <X size={24} />
                            </button>
                            <div className="flex items-center gap-2">
                                <img width={28} height={28} className='rounded-full' src={logo} alt="Logo" />
                                <span className="text-md font-black italic tracking-tight text-slate-900">CodeCircle</span>
                            </div>
                        </div>

                        {/* Drawer Links */}
                        <nav className="flex-1 space-y-1 overflow-y-auto">
                            {menuItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center gap-4 p-3 rounded-xl transition-all ${isActive(item.path)
                                        ? 'font-bold text-slate-900 bg-slate-100'
                                        : 'text-slate-600 active:bg-slate-50'
                                        }`}
                                >
                                    <span className={isActive(item.path) ? 'text-slate-900' : 'text-slate-500'}>
                                        {item.icon}
                                    </span>
                                    <span className="text-[14px] font-medium">{item.name}</span>
                                </Link>
                            ))}
                        </nav>

                        {/* Mobile Drawer Logout */}
                        <div className="pt-4 border-t border-slate-100">
                            <button
                                onClick={logOut}
                                className="flex w-full items-center gap-4 p-3 rounded-xl text-red-500 active:bg-red-50 transition-all cursor-pointer">
                                <LogOut size={24} />
                                <span className="font-medium text-[14px]">Logout</span>
                            </button>
                        </div>
                    </div>
                </>
            ) : (
                /* ========================================================= */
                /* NOT LOGGED IN STATE (Login Prompt View)                   */
                /* ========================================================= */
                <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 p-4">
                    <div className="text-center space-y-4 max-w-sm bg-white p-8 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100">
                        <img width={64} height={64} className="rounded-full mx-auto shadow-md" src={logo} alt="Logo" />
                        <div>
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">Welcome to CodeCircle</h2>
                            <p className="text-slate-400 text-sm mt-1">Please sign in to access your dashboard and appointments.</p>
                        </div>
                        <div className="pt-2 flex justify-center">
                            <LoginBtn />
                            {/* <button>Login</button> */}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Sidebar;