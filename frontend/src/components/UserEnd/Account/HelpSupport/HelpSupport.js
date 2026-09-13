import React from 'react';
import './HelpSupport.css';

const HelpSupport = ({ user }) => {
    return (
            <div >
              <div className="account-card-section">
                <h2 className="account-section-title" style={{ fontSize: '1.35rem', marginBottom: 'var(--space-4)' }}>Help & Technical Support</h2>
                
                <form className="support-ticket-form">
                  <div className="form-group">
                    <label className="form-label" htmlFor="sup-topic">Topic / Category</label>
                    <select id="sup-topic" className="input">
                      <option>Hardware Compatibility Check</option>
                      <option>Order Tracking & Shipping</option>
                      <option>Warranty Claim & Returns</option>
                      <option>Custom PC Builder Advice</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="sup-order">Related Order Number (Optional)</label>
                    {/* Added a datalist so the user's actual order numbers auto-populate as suggestions */}
                    <input type="text" id="sup-order" className="input" placeholder="e.g. LUM-1024" list="user-orders-list" />
                    <datalist id="user-orders-list">
                      {user?.recentOrdersSummary?.map((order) => (
                        <option key={order.id} value={order.orderNumber} />
                      ))}
                    </datalist>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="sup-msg">Describe Your Question or Issue</label>
                    <textarea id="sup-msg" className="input" rows="4" placeholder="How can our hardware engineers assist you today?" required></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary">Submit Support Request</button>
                </form>
              </div>
            </div>
    );
};

export default HelpSupport;