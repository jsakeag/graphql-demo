'use client';

import React from 'react';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';

export default function ResponseViewer({ result, loading }) {
  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <CheckCircle2 className="w-5 h-5" />
        Response
      </h3>
      
      <div className="bg-slate-900 rounded p-4 h-80 overflow-auto border border-slate-700">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
          </div>
        ) : result ? (
          <pre className="text-sm">
            <code className={result.errors ? 'text-red-400' : 'text-blue-400'}>
              {JSON.stringify(result, null, 2)}
            </code>
          </pre>
        ) : (
          <p className="text-gray-500 text-center mt-16">
            Execute a query to see results
          </p>
        )}
      </div>

      {result?.data && !result?.errors && (
        <div className="mt-4 p-3 bg-green-900/30 border border-green-700 rounded">
          <p className="text-green-400 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Query executed successfully!
          </p>
        </div>
      )}

      {result?.errors && (
        <div className="mt-4 p-3 bg-red-900/30 border border-red-700 rounded">
          <p className="text-red-400 text-sm flex items-center gap-2">
            <XCircle className="w-4 h-4" />
            {result.errors[0].message}
          </p>
        </div>
      )}
    </div>
  );
}