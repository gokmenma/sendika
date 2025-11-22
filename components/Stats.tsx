import React from 'react';

const Stats: React.FC = () => {
  return (
    <section className="bg-primary-900 py-16 relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
            <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-accent-500 blur-3xl"></div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
          <div className="flex flex-col p-4">
            <dt className="order-2 mt-2 text-lg leading-6 font-medium text-blue-200">Kayıtlı Üye</dt>
            <dd className="order-1 text-5xl font-extrabold text-white">15k+</dd>
          </div>
          <div className="flex flex-col p-4">
            <dt className="order-2 mt-2 text-lg leading-6 font-medium text-blue-200">Hizmet Şubesi</dt>
            <dd className="order-1 text-5xl font-extrabold text-white">81</dd>
          </div>
          <div className="flex flex-col p-4">
            <dt className="order-2 mt-2 text-lg leading-6 font-medium text-blue-200">Hukuki Kazanım</dt>
            <dd className="order-1 text-5xl font-extrabold text-white">2500+</dd>
          </div>
          <div className="flex flex-col p-4">
            <dt className="order-2 mt-2 text-lg leading-6 font-medium text-blue-200">Yıllık Tecrübe</dt>
            <dd className="order-1 text-5xl font-extrabold text-white">12</dd>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;