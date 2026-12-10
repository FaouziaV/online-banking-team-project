
import { useEffect, useState } from 'react';
import { Users, Copy } from 'lucide-react';
import api from '../api';

export default function Beneficiaries() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/banking/beneficiaries')
      .then(r => setItems(r.data.beneficiaries))
      .catch(() => setError('Unable to load beneficiaries.'));
  }, []);

  const filteredItems = items.filter(b =>
    `${b.full_name} ${b.account_number}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  async function copy(number) {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(number);
      setTimeout(() => setCopied(''), 1600);
    } catch {
      setError('Clipboard access is unavailable in this browser.');
    }
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <div className="eyebrow">PAYMENTS DIRECTORY</div>
          <h1>Beneficiaries</h1>
          <p>
            Registered demo account holders you can transfer money to.
          </p>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      <div className="content-card">

        <div className="filter-search mb-3">
          <Users size={17} />

          <input
            type="text"
            placeholder="Search by name or account number..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {filteredItems.length ? (
          <div className="beneficiary-list">
            {filteredItems.map((b, i) => (
              <div
                className="beneficiary-item"
                key={b.id || i}
              >
                <div className="beneficiary-info">
                  <h5>{b.full_name}</h5>
                  <p>{b.account_number}</p>
                </div>

                <button
                  className="btn btn-outline-primary"
                  onClick={() => copy(b.account_number)}
                >
                  <Copy size={16} />
                  {copied === b.account_number
                    ? 'Copied!'
                    : 'Copy Account'}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p>No beneficiaries found.</p>
        )}

        <div className="security-footnote">
          Only active accounts registered in this demo application
          are listed. Always verify the recipient account number
          before a transfer.
        </div>

      </div>
    </div>
  );
}
