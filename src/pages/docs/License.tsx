import { DocLayout } from "@/components/layout/DocLayout";
import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function License() {
  return (
    <DocLayout>
      <div className="container p-6">
        <h1 className="text-3xl font-bold text-center text-primary mb-10">
          Unlock Greater Value Tailored to Your Goals
        </h1>

        <div className="border text-black rounded-md overflow-hidden">
          <div className="grid grid-cols-3">
            {/* Header Row */}
            <div className="p-4 font-bold text-lg border">Product Plans</div>
            <div className="p-4 font-bold text-center border">
              Regular License
            </div>
            <div className="p-4 font-bold text-center border relative">
              Extended License
              <Badge className="absolute top-1 right-2 bg-blue-500 text-white">
                Recommended
              </Badge>
            </div>

            {/* Lifetime License Validity */}
            <div className="p-4 border">Lifetime License Validity</div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>

            {/* Permitted for 1 Domain */}
            <div className="p-4 border">Permitted for more than 1 Domain</div>
            <div className="p-4 border flex justify-center">
              <X className="text-red-500" />
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>

            {/* 6 months of general and technical support */}
            <div className="p-4 border">
              <div>6 months of general and technical support</div>
              <div className="text-sm text-gray-500">
                (As per Envato support policy)
              </div>
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>

            {/* All Premium Features */}
            <div className="p-4 border">All Premium Features</div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>

            {/* Lifetime FREE Update */}
            <div className="p-4 border">Lifetime FREE Update</div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>

            {/* For Personal Project */}
            <div className="p-4 border">For Personal Project</div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>

            {/* For Commercial Projects */}
            <div className="p-4 border">
              <div>For Commercial Projects</div>
              <div className="text-sm text-gray-500">
                (If the end project is paid for using or sell)
              </div>
            </div>
            <div className="p-4 border flex justify-center">
              <X className="text-red-500" />
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>

            {/* 1 Year Priority Support */}
            <div className="p-4 border">1 Year Priority Support</div>
            <div className="p-4 border flex justify-center">
              <X className="text-red-500" />
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>

            {/* AnyDesk Support */}
            <div className="p-4 border">AnyDesk Support</div>
            <div className="p-4 border flex justify-center">
              <X className="text-red-500" />
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>

            {/* FREE Website Setup */}
            <div className="p-4 border">
              <div>FREE Website & App Setup</div>
              <div className="text-sm text-gray-500">
                (One Time If Applicable)
              </div>
            </div>
            <div className="p-4 border flex justify-center">
              <X className="text-red-500" />
            </div>
            <div className="p-4 border flex justify-center">
              <Check className="text-green-500" />
            </div>
          </div>
        </div>
      </div>
    </DocLayout>
  );
}
