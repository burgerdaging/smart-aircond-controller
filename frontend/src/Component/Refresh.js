const W4idgetRefresh = ({ onResetLayout }) => {
  return (
    <div style={{ padding: '10px', textAlign: 'center' }}>
      <h3>Widget Four: Layout Reset</h3>
      <button
        onClick={onResetLayout} // This calls the function passed from App.js
        style={{
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '16px',
          marginTop: '15px'
        }}
      >
        Reset Layout
      </button>
    </div>
  );
};

export default W4idgetRefresh;