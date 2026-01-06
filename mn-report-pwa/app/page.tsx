
export default function Page() {
  return (
    <main style={{ maxWidth: 600, margin: '0 auto', padding: 16 }}>
      <h1>MN Report Generator</h1>
      <select style={{ width: '100%', marginBottom: 8 }}>
        <option>Fruit Profile</option>
        <option>MN Report</option>
        <option>BB Education Report</option>
        <option>Mannam Report</option>
      </select>
      <textarea
        placeholder="Paste raw meeting notes"
        style={{ width: '100%', height: 200, marginBottom: 8 }}
      />
      <button style={{ width: '100%', padding: 12 }}>
        Generate Report
      </button>
    </main>
  );
}
