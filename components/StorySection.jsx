export default function StorySection() {
  return (
    <section className="section reveal" id="story">
      <div className="container">
        <div>
          <span className="eyebrow">Farm to Bottle in 24 Hours</span>
          <h2 className="section-title">How Isha Keeps Fruit Alive</h2>
          <p className="section-sub">
            Traditional smoothies lose up to 60% of their natural antioxidants during high-heat pasteurisation. We never cook our fruit.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: '24px',
          marginTop: '40px'
        }}>
          <div style={{ background: '#FFFFFF', borderRadius: '26px', padding: '30px', border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-card)' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--active-bg)', color: 'var(--plum)', fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px' }}>01</div>
            <h3 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '24px', marginBottom: '8px' }}>Harvested at Peak Ripeness</h3>
            <p style={{ fontSize: '14px', color: 'var(--plum-soft)', lineHeight: 1.6 }}>We partner directly with hillside berry farms and coastal orchards to pick fruit only when natural Brix sweetness peaks.</p>
          </div>

          <div style={{ background: '#FFFFFF', borderRadius: '26px', padding: '30px', border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-card)' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--active-bg)', color: 'var(--plum)', fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px' }}>02</div>
            <h3 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '24px', marginBottom: '8px' }}>Cold-Pressed Under 4°C</h3>
            <p style={{ fontSize: '14px', color: 'var(--plum-soft)', lineHeight: 1.6 }}>Whole fruit is crushed and hydraulic-pressed in chilled rooms so delicate enzymes, fibre, and bright colours stay intact.</p>
          </div>

          <div style={{ background: '#FFFFFF', borderRadius: '26px', padding: '30px', border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-card)' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--active-bg)', color: 'var(--plum)', fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px' }}>03</div>
            <h3 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '24px', marginBottom: '8px' }}>Sealed Without Preservatives</h3>
            <p style={{ fontSize: '14px', color: 'var(--plum-soft)', lineHeight: 1.6 }}>Bottled immediately in recyclable UV-protective glass and delivered straight to your doorstep in insulated ice packs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
