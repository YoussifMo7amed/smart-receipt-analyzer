import React, { useState, useMemo } from 'react';
import UploadDropzone from '../components/UploadDropzone';
import LoadingState from '../components/LoadingState';
import ReceiptPreview from '../components/ReceiptPreview';
import ReceiptItemsTable from '../components/ReceiptItemsTable';
import ErrorState from '../components/ErrorState';
import { getUploadUrl, uploadFile, analyzeReceipt } from '../services/aws';
import { receiptService } from '../services/receiptService';
import { Receipt } from '../types';
import { CheckCircle2, Save, X, Upload as UploadIcon } from 'lucide-react';
import { formatDate } from '../utils/helpers';

interface UploadProps {
  onUploadSuccess: () => void;
}

const S3_BASE_URL = "https://receipt-analyzer-youssef.s3.amazonaws.com";

const Upload: React.FC<UploadProps> = ({ onUploadSuccess }) => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loadingStage, setLoadingStage] = useState<'idle' | 'uploading' | 'analyzing'>('idle');
  const [parsedReceipt, setParsedReceipt] = useState<Receipt | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fullImageUrl = useMemo(() => {
    if (!parsedReceipt?.image) return null;
    return `${S3_BASE_URL}/${parsedReceipt.image}`;
  }, [parsedReceipt]);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
    setParsedReceipt(null);
    setError(null);
  };

  const handleStartProcess = async () => {
    if (!file) return;

    setError(null);
    setLoadingStage('uploading');

    try {
      const { uploadUrl, key } = await getUploadUrl(file.name, file.type);
      if (!uploadUrl || !key) throw new Error("Invalid upload credentials received");

      await uploadFile(uploadUrl, file);

      setLoadingStage('analyzing');
      const result = await analyzeReceipt(key);
      
      if (!result) throw new Error("No analysis data returned from server");
      
      setParsedReceipt(result);
    } catch (err) {
      console.error("Process failed:", err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred during processing');
    } finally {
      setLoadingStage('idle');
    }
  };

  const handleSave = () => {
    if (parsedReceipt) {
      receiptService.saveReceipt(parsedReceipt);
      onUploadSuccess();
    }
  };

  const handleReset = () => {
    setFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setParsedReceipt(null);
    setError(null);
    setLoadingStage('idle');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Scan Receipt</h1>
        <p className="text-gray-500 mt-1">Direct integration with AWS Textract for real-time analysis.</p>
      </div>

      {!file && !loadingStage.includes('ing') && (
        <UploadDropzone onFileSelect={handleFileSelect} />
      )}

      {file && !parsedReceipt && loadingStage === 'idle' && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <UploadIcon className="w-5 h-5 text-primary-600" />
              <span className="font-bold text-gray-900">{file.name}</span>
            </div>
            <button onClick={handleReset} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {previewUrl && (
            <div className="aspect-video w-full rounded-lg overflow-hidden border border-gray-100 bg-gray-50">
              <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
            </div>
          )}

          <button
            onClick={handleStartProcess}
            className="w-full py-3 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200 flex items-center justify-center gap-2"
          >
            Start Analysis
          </button>
        </div>
      )}

      {loadingStage === 'uploading' && <LoadingState message="Uploading..." />}
      {loadingStage === 'analyzing' && <LoadingState message="Analyzing..." />}

      {error && <ErrorState message={error} onRetry={handleReset} />}

      {parsedReceipt && fullImageUrl && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-full text-green-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Analysis Result</h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleReset}
                className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2"
              >
                <X className="w-4 h-4" /> Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200 flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Result
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ReceiptPreview imageUrl={fullImageUrl} />
            
            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm flex flex-col">
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">File Name</p>
                <h3 className="text-xl font-black text-gray-900 break-all">{file?.name || 'Unknown File'}</h3>
                <p className="text-sm text-gray-400 mt-1">
                  Created at: {parsedReceipt.createdAt ? formatDate(parsedReceipt.createdAt) : 'N/A'}
                </p>
              </div>

              <div className="flex-1">
                <ReceiptItemsTable items={parsedReceipt.items || []} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Upload;
