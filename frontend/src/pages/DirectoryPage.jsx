import React, { useState } from 'react';

const districts = [
  { name: 'Colombo', province: 'Western', address: 'District Secretariat, Narahenpita, Colombo 05', phone: '011-2369120', email: 'colombo.cd@gov.lk', officer: 'Mrs. K. Perera' },
  { name: 'Gampaha', province: 'Western', address: 'District Secretariat, Kachcheri Complex, Gampaha', phone: '033-2222234', email: 'gampaha.cd@gov.lk', officer: 'Mr. R. Fernando' },
  { name: 'Kandy', province: 'Central', address: 'District Secretariat, William Gopallawa Mw, Kandy', phone: '081-2222256', email: 'kandy.cd@gov.lk', officer: 'Dr. S. Bandara' },
  { name: 'Matale', province: 'Central', address: 'District Secretariat, Kandy Road, Matale', phone: '066-2222281', email: 'matale.cd@gov.lk', officer: 'Mrs. D. Rathnayake' },
  { name: 'Galle', province: 'Southern', address: 'District Secretariat, Fort, Galle', phone: '091-2234210', email: 'galle.cd@gov.lk', officer: 'Mr. T. De Silva' },
  { name: 'Matara', province: 'Southern', address: 'District Secretariat, Beach Road, Matara', phone: '041-2222215', email: 'matara.cd@gov.lk', officer: 'Mrs. N. Jayasinghe' },
  { name: 'Kurunegala', province: 'North Western', address: 'District Secretariat, Colombo Rd, Kurunegala', phone: '037-2222240', email: 'kurunegala.cd@gov.lk', officer: 'Mr. P. Wickramasinghe' },
  { name: 'Jaffna', province: 'Northern', address: 'District Secretariat, Kandy Road, Jaffna', phone: '021-2222277', email: 'jaffna.cd@gov.lk', officer: 'Mrs. K. Rajendran' },
  { name: 'Batticaloa', province: 'Eastern', address: 'District Secretariat, Kachcheri, Batticaloa', phone: '065-2224432', email: 'batticaloa.cd@gov.lk', officer: 'Mr. M. Rizwan' },
  { name: 'Anuradhapura', province: 'North Central', address: 'District Secretariat, Maithripala Senanayake Mw', phone: '025-2222238', email: 'anuradhapura.cd@gov.lk', officer: 'Mrs. H. Disanayake' },
];

export default function DirectoryPage() {
  const [province, setProvince] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = districts.filter((d) => {
    const matchProv = province === 'All' || d.province === province;
    const q = query.toLowerCase();
    const matchQuery = d.name.toLowerCase().includes(q) || d.officer.toLowerCase().includes(q) || d.address.toLowerCase().includes(q);
    return matchProv && matchQuery;
  });

  return (
    <section className="py-16 sm:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-maroon font-bold text-xs uppercase tracking-widest">Island-Wide Network</span>
            <h2 className="text-3xl font-extrabold text-navy mt-1">District Counseling Directory</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-navy"
            >
              <option value="All">All Provinces</option>
              <option value="Western">Western Province</option>
              <option value="Central">Central Province</option>
              <option value="Southern">Southern Province</option>
              <option value="North Western">North Western Province</option>
              <option value="Northern">Northern Province</option>
              <option value="Eastern">Eastern Province</option>
              <option value="North Central">North Central Province</option>
            </select>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search district or officer..."
              className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-navy w-56"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-8 text-slate-500">
              No district counseling offices match your search.
            </div>
          ) : (
            filtered.map((d) => (
              <div key={d.name} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:border-gold transition">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-extrabold text-navy text-lg">{d.name}</h3>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-navy/10 text-navy">{d.province}</span>
                </div>
                <p className="text-xs text-slate-600 mb-3">
                  <i className="fa-solid fa-location-dot text-maroon mr-1.5"></i>{d.address}
                </p>
                <div className="space-y-1 text-xs text-slate-700 border-t border-slate-100 pt-3">
                  <p><i className="fa-solid fa-user-tie text-gold mr-1.5"></i><strong>Officer:</strong> {d.officer}</p>
                  <p><i className="fa-solid fa-phone text-gold mr-1.5"></i><a href={`tel:${d.phone}`} className="hover:text-maroon">{d.phone}</a></p>
                  <p><i className="fa-solid fa-envelope text-gold mr-1.5"></i>{d.email}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}