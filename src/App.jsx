import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/layout/ProtectedRoute';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const Help = lazy(() => import('./pages/Help'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const LanguagePage = lazy(() => import('./pages/LanguagePage'));
const Marketplace = lazy(() => import('./pages/Marketplace'));
const Mandis = lazy(() => import('./pages/Mandis'));
const Storage = lazy(() => import('./pages/Storage'));
const CropList = lazy(() => import('./pages/CropList'));
const CropPreview = lazy(() => import('./pages/CropPreview'));
const CultivatedCrops = lazy(() => import('./pages/CultivatedCrops'));
const CropDetails = lazy(() => import('./pages/CropDetails'));
const FarmerDashboard = lazy(() => import('./pages/FarmerDashboard'));
const ApplyCrop = lazy(() => import('./pages/ApplyCrop'));
const ApplicationDetails = lazy(() => import('./pages/ApplicationDetails'));
const SearchApplication = lazy(() => import('./pages/SearchApplication'));
const ModuleApplicationSearch = lazy(() => import('./pages/ModuleApplicationSearch'));
const SellerDashboard = lazy(() => import('./pages/SellerDashboard'));
const SellCrop = lazy(() => import('./pages/SellCrop'));
const BuyerDashboard = lazy(() => import('./pages/BuyerDashboard'));
const BuyCrop = lazy(() => import('./pages/BuyCrop'));
const RegisterWarehouse = lazy(() => import('./pages/RegisterWarehouse'));
const RegisterMandi = lazy(() => import('./pages/RegisterMandi'));
const Profile = lazy(() => import('./pages/Profile'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="help" element={<Help />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="language" element={<LanguagePage />} />
        <Route path="marketplace" element={<Marketplace />} />
        <Route path="mandis" element={<Mandis />} />
        <Route path="storage" element={<Storage />} />
        <Route path="farmer/mandis" element={<Mandis />} />
        <Route path="farmer/storage" element={<Storage />} />
        <Route path="farmer/crops" element={<CropList />} />
        <Route path="farmer/crops/:id" element={<CropPreview />} />
        <Route path="farmer/cultivated-crops" element={<CultivatedCrops />} />
        <Route path="farmer/cultivated-crops/:id" element={<CropDetails />} />
        <Route path="search-application" element={<SearchApplication />} />
        <Route path="applications/crop-cultivation" element={<ModuleApplicationSearch moduleKey="cultivation" />} />
        <Route path="applications/mandi" element={<ModuleApplicationSearch moduleKey="mandi" />} />
        <Route path="applications/warehouse" element={<ModuleApplicationSearch moduleKey="warehouse" />} />
        <Route path="applications/crop-selling" element={<ModuleApplicationSearch moduleKey="selling" />} />
        <Route path="farmer/applications/:id" element={<ApplicationDetails />} />
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<Profile />} />
          <Route path="farmer/dashboard" element={<FarmerDashboard />} />
          <Route path="farmer/apply-crop" element={<ApplyCrop />} />
          <Route path="seller/dashboard" element={<SellerDashboard />} />
          <Route path="seller/sell-crop" element={<SellCrop />} />
          <Route path="buyer/dashboard" element={<BuyerDashboard />} />
          <Route path="buyer/buy-crop" element={<BuyCrop />} />
          <Route path="storage/register" element={<RegisterWarehouse />} />
          <Route path="mandis/register" element={<RegisterMandi />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
