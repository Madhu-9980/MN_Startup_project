import React, { useState } from "react";
import { Search, ChevronDown, ChevronUp, Book, Lock, CreditCard, Settings } from "lucide-react";
import { useTranslations } from '../../../../../utils/translations';

const FAQSection = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const t = useTranslations();

  const faqs = [
    { question: t.faqResetPassword, answer: t.faqResetPasswordAnswer },
    { question: t.faqFindInvoices, answer: t.faqFindInvoicesAnswer },
    { question: t.faqContactSupport, answer: t.faqContactSupportAnswer },
    { question: t.faqRefundPolicy, answer: t.faqRefundPolicyAnswer },
    { question: t.faqJoinCommunity, answer: t.faqJoinCommunityAnswer },
  ];

  const categories = [
    { icon: <Book className="w-7 h-7" />, title: t.gettingStarted, description: t.gettingStartedDesc },
    { icon: <Lock className="w-7 h-7" />, title: t.accountSecurity, description: t.accountSecurityDesc },
    { icon: <CreditCard className="w-7 h-7" />, title: t.billingPayments, description: t.billingPaymentsDesc },
    { icon: <Settings className="w-7 h-7" />, title: t.technicalIssues, description: t.technicalIssuesDesc },
  ];

  // ✅ Filter FAQs based on search query
  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
      {/* 🔍 Search Bar */}
      <div className="relative max-w-lg mx-auto mb-8 sm:mb-10">
        <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4 sm:w-5 sm:h-5" />
        <input
          type="text"
          placeholder={t.searchFAQs}
          className="w-full pl-10 sm:pl-12 pr-4 py-2 sm:py-3 bg-white/70 backdrop-blur-lg border border-gray-300 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm sm:text-base"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* ❓ FAQ Accordion */}
      <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-12">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, index) => (
            <div key={index} className="glass shadow-lg border border-gray-200 rounded-xl transition-transform hover:shadow-xl">
              <button
                className="w-full px-4 sm:px-6 py-4 sm:py-5 flex justify-between items-center text-gray-900 font-medium text-left text-sm sm:text-base"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span className="pr-4">{faq.question}</span>
                {openFaq === index ? (
                  <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                )}
              </button>
              {openFaq === index && (
                <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-gray-600 transition-all duration-300 text-sm sm:text-base">
                  {faq.answer}
                </div>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center text-sm sm:text-base">{t.noMatchingFAQs}</p>
        )}
      </div>

      {/* 🔹 Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {categories.map((category, index) => (
          <div
            key={index}
            className="p-4 sm:p-6 glass rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer"
          >
            <div className="text-blue-600 mb-3 sm:mb-4">{category.icon}</div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 leading-tight">
              {category.title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {category.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;
