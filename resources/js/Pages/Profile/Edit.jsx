import HRLayout from '@/Layouts/HRLayout';
import ITLayout from '@/Layouts/ITLayout';
import EmployeeLayout from '@/Layouts/EmployeeLayout';
import { Head, usePage } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status, user }) {
    const role = user.role?.toLowerCase();
    const Layout = role === 'rh' || role === 'hr' ? HRLayout : role === 'it' ? ITLayout : EmployeeLayout;

    return (
        <Layout>
            <Head title="Mon Profil" />
            
            <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                <div className="mb-8">
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight lowercase">mon profil</h2>
                    <p className="text-sm text-slate-500 font-medium mt-1 lowercase">gérez vos informations personnelles et de sécurité.</p>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-6 shadow-xl shadow-slate-200/40 rounded-3xl border border-slate-100">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-xl"
                        />
                    </div>

                    <div className="bg-white p-6 shadow-xl shadow-slate-200/40 rounded-3xl border border-slate-100">
                        <UpdatePasswordForm className="max-w-xl" />
                    </div>

                    <div className="bg-white p-6 shadow-xl shadow-slate-200/40 rounded-3xl border border-slate-100">
                        <DeleteUserForm className="max-w-xl" />
                    </div>
                </div>
            </div>
        </Layout>
    );
}
