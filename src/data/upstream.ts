export const llvmDiscourseProfile = "https://discourse.llvm.org/u/StarOne01";

export const upstreamThreads = [
  {
    id: "rfc-91869",
    label: "LLVM Discourse · RFC #91869",
    title:
      "Should vector.transfer_read/transfer_write indices be treated as unsigned/non-negative?",
    href: "https://discourse.llvm.org/t/rfc-vector-should-vector-transfer-read-transfer-write-indices-be-treated-as-unsigned-non-negative/91869",
    cta: "Read the RFC",
    note: "MLIR Vector RFC on signedness of transfer indices, opened alongside the VectorToSCF bounds-check fix.",
  },
] as const;
