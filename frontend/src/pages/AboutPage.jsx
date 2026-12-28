export default function AboutPage() {
  const leaders = [
    {
      name: 'Secretary to the Ministry',
      role: 'MRDS Sri Lanka',
      img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      fallback: 'https://placehold.co/320x380/E8D7B9/6E4B0B?text=Secretary',
    },
    {
      name: 'Director',
      role: 'Counseling Division',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      fallback: 'https://placehold.co/320x380/E8D7B9/6E4B0B?text=Director',
    },
    {
      name: 'Chief Counseling Officer',
      role: 'National Coordination Unit',
      img: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=400&q=80',
      fallback: 'https://placehold.co/320x380/E8D7B9/6E4B0B?text=Chief+Officer',
    },
  ];

  return (
    <section className="bg-gov-beige py-14 min-h-[60vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-bold text-gov-brown">Leading Representatives For</p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gov-text mt-1">
          Counseling &amp; Community Empowerment
        </h2>
        <div className="w-20 h-1 bg-gov-brown mx-auto mt-3 mb-10 rounded-full" />

        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {leaders.map((person, idx) => (
            <div key={idx} className="bg-white p-2.5 rounded-lg shadow-md border border-gov-border/60">
              <img
                src={person.img}
                alt={person.name}
                className="w-full h-60 object-cover object-top rounded"
                onError={(e) => {
                  e.currentTarget.src = person.fallback;
                }}
              />
              <div className="pt-3 pb-1">
                <h3 className="font-bold text-sm text-gov-brown">{person.name}</h3>
                <p className="text-xs text-slate-600">{person.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}