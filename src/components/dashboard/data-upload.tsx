'use client';

import { useState, useEffect, useRef } from 'react';
import { Upload, FileCheck2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function DataUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isUploading && uploadProgress < 100) {
      timer = setTimeout(() => {
        setUploadProgress((prev) => Math.min(prev + Math.random() * 25, 100));
      }, 300);
    } else if (uploadProgress === 100) {
      setTimeout(() => {
        setIsUploading(false);
      }, 500);
    }
    return () => clearTimeout(timer);
  }, [isUploading, uploadProgress]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'text/csv') {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload a CSV file.',
        });
        return;
      }
      setSelectedFile(file);
      setIsUploading(true);
      setUploadProgress(0);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleCancel = () => {
    setSelectedFile(null);
    setIsUploading(false);
    setUploadProgress(0);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  return (
    <div className="w-full space-y-2">
      <Input
        type="file"
        ref={fileInputRef}
        className="hidden"
        onChange={handleFileChange}
        accept=".csv"
      />
      
      {!selectedFile ? (
        <Button onClick={handleButtonClick} className="w-full" variant="outline">
          <Upload className="mr-2 h-4 w-4" />
          Upload CSV Data
        </Button>
      ) : (
        <div className="space-y-2 rounded-md border border-dashed p-3 text-center">
            <div className="flex items-center justify-between text-sm">
                 <p className="truncate pr-2">{selectedFile.name}</p>
                 {uploadProgress === 100 ? (
                    <FileCheck2 className="h-5 w-5 flex-shrink-0 text-green-500" />
                 ) : (
                    <Button variant="ghost" size="icon" className="h-6 w-6 flex-shrink-0" onClick={handleCancel}>
                        <X className="h-4 w-4" />
                    </Button>
                 )}
            </div>
            {isUploading && (
                <Progress value={uploadProgress} className="h-2 w-full" />
            )}
        </div>
      )}
    </div>
  );
}
