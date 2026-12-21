const title = {
  en: "Before a Bulk Chemical Order: Match the Sample to the Shipment",
  zh: "化工品大货下单前，怎么确认样品和交付批次对得上？",
};

const description = {
  en: "A buyer’s guide to checking chemical sample origin, agreeing on acceptance criteria and reviewing the bulk batch COA before shipment.",
  zh: "从样品来源、验收指标到大货批次 COA，梳理化工品样品通过后、批量下单前要确认的问题。",
};

export const chemicalSampleGuide = {
  slug: "chemical-sample-approval-before-bulk-order",
  datePublished: "2026-12-21",
  title,
  seoTitle: title,
  tag: { en: "Supplier Evaluation", zh: "供应商审核" },
  text: description,
  seoDescription: description,
  coverImage: "/page-assets/batch-document-review-v1.webp",
  content: {
    en: `A sample passes your lab test. Then the supplier sends a bulk quote with the same product name and a different grade code. Before you approve the order, ask one question: what connects the material you tested to the material they plan to ship?

## Find out what you actually tested

Ask the supplier for the producer, grade code, sample lot and sample COA. Record those details beside your own test results. If the sample came from a different lot, ask whether it came from the same producer and commercial grade. A representative sample can be useful even when the bulk batch has yet to be assigned.

Suppose your lab approves a sample because it meets a tight water limit. The bulk quote might say only “industrial grade.” Ask the seller to put the agreed water limit, units and test method on the purchase specification. Otherwise the seller and your lab may be working to different acceptance criteria.

## Agree on what happens if the bulk source changes

Write down which details need your approval before substitution, such as the producer, grade or any test method that affects acceptance. Agree on who will review the change and whether another sample or test is needed. If the order may ship in multiple batches, ask how each lot will be identified on the labels and paperwork.

## Review the actual lot before release

When the lot is assigned, ask for its COA. Compare the producer, grade, lot number, reported results and methods with the purchase specification, then check that the lot identifiers match the shipment records. If a critical result is missing, raise it before release and agree how it will be confirmed. For a first order, agree in advance whether a retained sample or third-party inspection is needed.

## A short note you can send to the supplier

“Our lab approved sample [reference] from [producer], grade [code]. Please confirm the proposed bulk producer and grade against the attached specification. Once the lot is assigned, send its COA and confirm how the lot number will appear on the labels. Let us know before substituting the producer or grade.”

If you have an approved sample record and a bulk offer, [send your sourcing requirement](/contact) with the key limits and destination. I can help identify which details match and which still need written confirmation. For the documents that go alongside the COA, see the [supplier document checklist](/insights/wholesale-chemical-supplier-documents-checklist).`,
    zh: `样品通过了实验室检测，供应商发来的大货报价却写着同样的品名、不同的牌号。下单前先问清楚一件事：之前检测的样品，和对方准备交付的货，靠什么对应起来？

## 先把样品的来历写清楚

向供应商确认生产商、牌号、样品批号和样品 COA，把这些信息与自己的检测结果存放在一起。如果样品和大货来自不同批次，确认是否为同一生产商的同一商业牌号。大货批次还没确定时，代表性样品也可以用于初步评估。

比如，样品通过是因为水分达到了你们的严格要求，但大货报价只写了「工业级」。这时应让卖方把双方确认的水分限值、单位和检测方法写进采购规格。否则供应商和你的实验室可能按不同标准验收。

## 提前说好，大货来源变了怎么办

把需要买方批准才能变更的事项写下来，例如生产商、牌号，或会影响验收结果的检测方法。提前约定由谁审核、是否要重新寄样或检测。如果订单可能分多个批次发货，也要确认标签和单证如何标识每个批次。

## 放行前核对交付批次

确定批次后索取对应的 COA，把生产商、牌号、批号、结果和检测方法与采购规格逐项核对，再检查发货记录上的批号是否一致。关键指标缺失时，应在放行前确认补测或核实方式。首单如果需要留样或第三方检验，也可提前约定。

## 可以直接发给供应商的一段话

「我方实验室已认可样品 [编号]，生产商为 [名称]，牌号为 [代码]。请根据附件规格确认大货生产商和牌号。批次确定后，请提供该批次 COA，并确认标签如何标注批号。如需更换生产商或牌号，请提前告知。」

如果你手上已有样品记录和大货报价，可以[提交采购需求](/contact)，附上关键指标和目的地。我可以协助梳理哪些信息已对上，哪些还需要卖方书面确认。COA 之外需要核对的资料，可参考[供应商文件清单](/insights/wholesale-chemical-supplier-documents-checklist)。`,
  },
};
