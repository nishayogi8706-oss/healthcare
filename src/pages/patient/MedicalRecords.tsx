import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import {
  getMediChainContract, getSigner, isMetaMaskInstalled, checkNetwork,
} from "@/lib/mediChain";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import {
  FileText, Search, Pill, TestTube, Stethoscope, Image, ClipboardList,
  Calendar, Link2, AlertTriangle, Shield, Lock, ExternalLink, Zap,
  Download,
} from "lucide-react";

interface MedicalRecord {
  id: string;
  record_type: string;
  title: string;
  description: string;
  record_date: string;
  file_url: string | null;
  doctor_id: string | null;
}

const typeColors: Record<string, string> = {
  diagnosis: "bg-blue-100 text-blue-700",
  prescription: "bg-green-100 text-green-700",
  lab_result: "bg-purple-100 text-purple-700",
  imaging: "bg-orange-100 text-orange-700",
  procedure: "bg-red-100 text-red-700",
  note: "bg-gray-100 text-gray-700",
};

const getIcon = (type: string) => {
  switch (type) {
    case "diagnosis": return Stethoscope;
    case "prescription": return Pill;
    case "lab_result": return TestTube;
    case "imaging": return Image;
    case "procedure": return ClipboardList;
    default: return FileText;
  }
};

/* ── MetaMask Banner ── */
const MetaMaskBanner = () => (
  <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row sm:items-center gap-4">
    <div className="flex items-start gap-3 flex-1">
      <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
      <div>
        <p className="font-semibold text-amber-800 text-sm">MetaMask Not Detected</p>
        <p className="text-amber-700 text-sm mt-0.5">
          Blockchain features require MetaMask. Install it as a browser extension to register records on-chain and grant doctor access.
        </p>
      </div>
    </div>
    <a
      href="https://metamask.io/download/"
      target="_blank"
      rel="noopener noreferrer"
      className="flex-shrink-0"
    >
      <Button variant="outline" size="sm" className="border-amber-300 text-amber-800 hover:bg-amber-100 gap-1.5 whitespace-nowrap">
        <ExternalLink className="w-4 h-4" />
        Install MetaMask
      </Button>
    </a>
  </div>
);

const MedicalRecords = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [metamaskAvailable, setMetamaskAvailable] = useState(false);

  /* Blockchain state */
  const [hash, setHash] = useState("");
  const [txLoading, setTxLoading] = useState(false);
  const [doctorWallet, setDoctorWallet] = useState("");
  const [selectedRecordId, setSelectedRecordId] = useState<number | null>(null);

  useEffect(() => {
    setMetamaskAvailable(isMetaMaskInstalled());
  }, []);

  /* ── Fetch records ── */
  useEffect(() => {
    const fetchRecords = async () => {
      if (!user) return;
      const { data, error } = await supabase
        .from("medical_records")
        .select("id, record_type, title, description, record_date, file_url, doctor_id")
        .eq("patient_id", user.id)
        .order("record_date", { ascending: false });
      if (!error && data) setRecords(data as MedicalRecord[]);
      setLoading(false);
    };
    fetchRecords();
  }, [user]);

  const handleBlockchainError = (err: any) => {
    const msg: string = err?.message || "";
    if (msg === "NO_METAMASK") {
      toast({ variant: "destructive", title: "MetaMask Required", description: "Please install MetaMask to use blockchain features." });
      return;
    }
    if (msg.includes("wrong network") || msg.includes("chain")) {
      toast({ variant: "destructive", title: "Wrong Network", description: "Please switch MetaMask to Monad Testnet (Chain ID: 10143)." });
      return;
    }
    toast({ variant: "destructive", title: "Transaction Failed", description: msg || "Something went wrong." });
  };

  /* ── Register on blockchain ── */
  const registerOnBlockchain = async () => {
    try {
      if (!await checkNetwork()) {
        toast({ variant: "destructive", title: "Wrong Network", description: "Switch MetaMask to Monad Testnet." });
        return;
      }
      const contract = await getMediChainContract();
      const tx = await contract.registerPatient();
      await tx.wait();
      toast({ title: "Registered on Blockchain ✅", description: "Your patient record is now on-chain." });
    } catch (err: any) {
      handleBlockchainError(err);
    }
  };

  /* ── Add record to blockchain ── */
  const addRecordOnBlockchain = async () => {
    if (!hash || !user) {
      toast({ variant: "destructive", title: "Missing Data", description: "Enter an IPFS hash first." });
      return;
    }
    try {
      setTxLoading(true);
      if (!await checkNetwork()) {
        toast({ variant: "destructive", title: "Wrong Network", description: "Switch MetaMask to Monad Testnet." });
        return;
      }
      const contract = await getMediChainContract();
      const tx = await contract.addMedicalRecord(hash);
      const receipt = await tx.wait();

      /* Save to Supabase (no blockchain_record_id column — just track block number in description) */
      const { error } = await supabase.from("medical_records").insert({
        patient_id: user.id,
        title: "Blockchain Medical Record",
        description: `Hash: ${hash} · Block: ${receipt.blockNumber}`,
        record_type: "note",
        record_date: new Date().toISOString().split("T")[0],
      });

      if (error) {
        toast({ variant: "destructive", title: "On-chain ✅, DB failed", description: error.message });
      } else {
        toast({ title: "Record Added ✅", description: "Saved on blockchain and in your records." });
        setHash("");
        /* Refresh records */
        const { data } = await supabase
          .from("medical_records")
          .select("id, record_type, title, description, record_date, file_url, doctor_id")
          .eq("patient_id", user.id)
          .order("record_date", { ascending: false });
        if (data) setRecords(data as MedicalRecord[]);
      }
    } catch (err: any) {
      handleBlockchainError(err);
    } finally {
      setTxLoading(false);
    }
  };

  /* ── Grant doctor access ── */
  const grantDoctorAccess = async () => {
    if (!doctorWallet || selectedRecordId === null) {
      toast({ variant: "destructive", title: "Missing Fields", description: "Enter doctor wallet address and record ID." });
      return;
    }
    try {
      if (!await checkNetwork()) {
        toast({ variant: "destructive", title: "Wrong Network", description: "Switch MetaMask to Monad Testnet." });
        return;
      }
      const contract = await getMediChainContract();
      const tx = await contract.grantAccess(selectedRecordId, doctorWallet);
      await tx.wait();
      toast({ title: "Access Granted ✅", description: "Doctor can now view this record on-chain." });
      setDoctorWallet("");
      setSelectedRecordId(null);
    } catch (err: any) {
      handleBlockchainError(err);
    }
  };

  const filteredRecords = records.filter((r) =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold font-display">Medical Records</h2>
        <p className="text-muted-foreground">Your health history, secured on blockchain</p>
      </div>

      {/* MetaMask warning banner */}
      {!metamaskAvailable && <MetaMaskBanner />}

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Blockchain Actions */}
        <Card className="border-0 shadow-float">
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" /> Blockchain Actions
              {metamaskAvailable
                ? <Badge className="bg-green-100 text-green-700 border-0 text-xs ml-auto">MetaMask Connected</Badge>
                : <Badge className="bg-amber-100 text-amber-700 border-0 text-xs ml-auto">Requires MetaMask</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={registerOnBlockchain}
              disabled={!metamaskAvailable}
              className="w-full gradient-primary text-white disabled:opacity-50"
            >
              <Shield className="w-4 h-4 mr-2" />
              Register Patient on Blockchain
            </Button>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Add Record via IPFS Hash</label>
              <div className="flex gap-2">
                <Input
                  placeholder="IPFS / encrypted hash (Qm...)"
                  value={hash}
                  onChange={(e) => setHash(e.target.value)}
                  disabled={!metamaskAvailable}
                  className="h-10"
                />
                <Button
                  onClick={addRecordOnBlockchain}
                  disabled={txLoading || !metamaskAvailable || !hash}
                  className="gradient-primary text-white flex-shrink-0"
                  size="sm"
                >
                  {txLoading ? (
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Adding...
                    </span>
                  ) : "Add"}
                </Button>
              </div>
            </div>

            {!metamaskAvailable && (
              <p className="text-xs text-muted-foreground text-center">
                Install MetaMask browser extension to use blockchain features
              </p>
            )}
          </CardContent>
        </Card>

        {/* Grant Doctor Access */}
        <Card className="border-0 shadow-float">
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" /> Grant Doctor Access
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <label className="text-sm font-medium text-muted-foreground">Doctor Wallet Address</label>
              <Input
                placeholder="0x... (doctor's Ethereum address)"
                value={doctorWallet}
                onChange={(e) => setDoctorWallet(e.target.value)}
                disabled={!metamaskAvailable}
                className="h-10 font-mono text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-muted-foreground">Blockchain Record ID</label>
              <Input
                type="number"
                placeholder="e.g. 42"
                value={selectedRecordId ?? ""}
                onChange={(e) => setSelectedRecordId(Number(e.target.value))}
                disabled={!metamaskAvailable}
                className="h-10"
              />
            </div>
            <Button
              onClick={grantDoctorAccess}
              disabled={!metamaskAvailable || !doctorWallet || selectedRecordId === null}
              className="w-full"
              variant="outline"
            >
              <Link2 className="w-4 h-4 mr-2" />
              Grant Access
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Records List */}
      <div className="relative mb-4 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search records..."
          className="pl-11 h-12"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Card className="border-0 shadow-float">
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Your Records
            <Badge variant="secondary" className="ml-auto">{records.length} total</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground font-medium">No records found</p>
              <p className="text-sm text-muted-foreground mt-1">
                {records.length === 0
                  ? "Your medical records will appear here once added by a doctor or via blockchain."
                  : `No results for "${searchQuery}"`}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredRecords.map((r, i) => {
                const Icon = getIcon(r.record_type);
                return (
                  <motion.div
                    key={r.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-4 p-4 bg-muted/40 rounded-xl hover:bg-muted/60 transition-colors"
                  >
                    <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="font-semibold text-sm">{r.title}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[r.record_type] || "bg-muted text-muted-foreground"}`}>
                          {r.record_type.replace("_", " ")}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-snug">{r.description}</p>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(r.record_date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </p>
                    </div>
                    {r.file_url && (
                      <a href={r.file_url} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Download className="w-4 h-4" />
                        </Button>
                      </a>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default MedicalRecords;
