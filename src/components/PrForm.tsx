import React from 'react';
import type { PrData } from '../types';

interface PrFormProps {
  data: PrData;
  onChange: (data: PrData) => void;
}

export const PrForm: React.FC<PrFormProps> = ({ data, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    onChange({
      ...data,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">PR Details</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">PR Title</label>
          <input
            type="text"
            name="title"
            value={data.title}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="e.g. Add user authentication"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Change Type</label>
            <select
              name="type"
              value={data.type}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="feature">Feature</option>
              <option value="bugfix">Bugfix</option>
              <option value="refactor">Refactor</option>
              <option value="docs">Documentation</option>
              <option value="chore">Chore</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ticket/Issue Link (Optional)</label>
            <input
              type="text"
              name="ticketLink"
              value={data.ticketLink}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="e.g. PROJ-123 or #45"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Summary (What and Why)</label>
          <textarea
            name="summary"
            value={data.summary}
            onChange={handleChange}
            rows={4}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="Describe what changes were made and why they are necessary..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Testing Steps</label>
          <textarea
            name="testingSteps"
            value={data.testingSteps}
            onChange={handleChange}
            rows={3}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="1. Go to page X...&#10;2. Click on Y...&#10;3. Verify Z happens..."
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Checklists</label>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="requiresConfigUpdate"
              name="requiresConfigUpdate"
              checked={data.requiresConfigUpdate}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="requiresConfigUpdate" className="ml-2 block text-sm text-gray-700">
              Requires configuration updates (env vars, etc.)
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="requiresDbMigration"
              name="requiresDbMigration"
              checked={data.requiresDbMigration}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="requiresDbMigration" className="ml-2 block text-sm text-gray-700">
              Requires database migrations
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};