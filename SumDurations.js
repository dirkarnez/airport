const sumDurations = (durations) =>
  durations
    .reduce((acc, timeStr) => {
      const [hours, minutes, seconds] = timeStr.split(':').map(Number);

      return new Date(
        Date.UTC(
          1970,
          0,
          acc.getUTCDate(),
          acc.getUTCHours() + hours,
          acc.getUTCMinutes() + minutes,
          acc.getUTCSeconds() + seconds
        )
      );
    }, new Date(0))
    .toISOString()
    .slice(11, 19);

function SumDurations() {
  const [ durations, setDurations ] = React.useState([]);

  const handleUpdate = (index, value) => {
    setDurations((prev) =>
      prev.map((item, i) => (i === index ? value : item))
    );
  };

  const handleAdd = () => {
    setDurations((prev) => [...prev, '00:00:00']);
  };

  const handleRemove = (index) => {
    setDurations((prev) => prev.filter((_, i) => i !== index));
  };

  const total = sumDurations(durations);
  
  return (
    <React.Fragment>
      <h5><a href="https://github.com/dirkarnez/airport/blob/main/SumDurations.js" target="_blank">SumDurations</a></h5>
      <br/>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {durations.map((duration, index) => (
          <div key={index} style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={duration}
              placeholder="hh:mm:ss"
              onChange={(e) => handleUpdate(index, e.target.value)}
              style={{ padding: '6px', flex: 1, fontFamily: 'monospace' }}
            />
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleRemove(index)}
              aria-label="Remove duration"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
  
      <button
        type="button"
        className="btn btn-primary"
        onClick={handleAdd}
        style={{ marginTop: '12px', padding: '6px 12px', cursor: 'pointer' }}
      >
        + Add Duration
      </button>
  
      <div style={{ marginTop: '16px', fontSize: '1.2rem' }}>
        <strong>Total:</strong> <code>{total}</code>
      </div>
    </React.Fragment>
  )
}

