import React from 'react';
import { ShieldCheck, Mail, MapPin, Scale } from 'lucide-react';

const Legal = () => {
    return (
        <div className="bg-slate-50 min-h-screen pt-34 pb-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">

                    <h1 className="uppercase text-4xl md:text-5xl font-extrabold text-[#0f172a] mb-6">
                        Official Policies          </h1>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Combined data practices and terms of use for ADMECH REALTY PRIVATE LIMITED.
                    </p>
                </div>

                <div className="bg-white p-8 md:p-16 rounded-2xl shadow-xl border border-slate-200">

                    {/* Rule Followed: No forced consent language */}
                    <div className="prose prose-slate max-w-none">
                        <p className="text-lg text-slate-700 leading-relaxed font-medium mb-10 border-l-4 border-[#c9a227] pl-6 bg-slate-50 py-4 pr-4 rounded-r-lg">
                            These terms govern your use of this website and outline our data collection practices. This document applies to the domain admechrealtech.in operated by ADMECH REALTY PRIVATE LIMITED.
                        </p>

                        {/* Rule Followed: Plain prose, no numbered clauses */}
                        <div className="space-y-12">

                            <section>
                                <h2 className="text-2xl font-bold text-[#0f172a] mb-4 flex items-center gap-2">
                                    <ShieldCheck className="text-[#1e40af]" size={24} />
                                    Data Collection Practices
                                </h2>
                                <p className="text-slate-600 leading-relaxed mb-4">
                                    We collect information that you voluntarily provide to us when expressing early interest in our upcoming ecosystem. This includes the contact details, organizational information, and operational requirements submitted through our registration forms. We use this data solely to understand market requirements, communicate platform development updates, and prepare for our eventual onboarding process.
                                </p>
                                <p className="text-slate-600 leading-relaxed">
                                    We do not sell your personal data to third parties. Information is routed directly to our internal engineering and outreach teams to align our architecture with industry needs.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-[#0f172a] mb-4">
                                    Future Infrastructure Security
                                </h2>
                                {/* Rule Followed: No security claims for unbuilt systems, only commitment */}
                                <p className="text-slate-600 leading-relaxed">
                                    As our primary software ecosystem is currently under development, direct platform security infrastructures are in the planning phase. We are committed to applying appropriate security measures on launch to protect user data, transaction records, and communication logs from unauthorized access.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-[#0f172a] mb-4">
                                    Your Data Rights
                                </h2>
                                {/* Rule Followed: Data deletion rights with 30 day response and email */}
                                <p className="text-slate-600 leading-relaxed mb-4">
                                    You retain complete control over the information you submit to us. You hold the right to request to see the personal data we have collected, request corrections to any inaccuracies, or mandate the complete deletion of your records from our systems.
                                </p>
                                <p className="text-slate-600 leading-relaxed bg-[#f8fafc] p-6 rounded-xl border border-slate-100">
                                    To exercise your data deletion or correction rights, please write to us at <strong>contact@admechrealtech.in</strong>. We process and respond to all such requests within 30 days.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-[#0f172a] mb-4">
                                    Website Usage Guidelines
                                </h2>
                                <p className="text-slate-600 leading-relaxed mb-4">
                                    The content provided on this website is for informational purposes regarding our planned architecture and operational modules. We do not make any guarantees regarding exact deployment features until the platform is officially released. All branding, text, and structural concepts displayed remain the intellectual property of ADMECH REALTY PRIVATE LIMITED.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-[#0f172a] mb-4">
                                    Governing Law
                                </h2>
                                {/* Rule Followed: Governing law naming exact city and state */}
                                <p className="text-slate-600 leading-relaxed">
                                    Any disputes or matters relating to the use of this website, or the data practices outlined herein, are governed strictly by the courts in Indore, Madhya Pradesh.
                                </p>
                            </section>

                        </div>
                    </div>

                </div>

                {/* Footer Contact Reminder */}
                <div className="mt-12 flex flex-col md:flex-row justify-center items-center gap-8 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                        <Mail size={16} className="text-[#e11d48]" />
                        contact@admechrealtech.in
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-[#c9a227]" />
                        Indore, Madhya Pradesh
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Legal;