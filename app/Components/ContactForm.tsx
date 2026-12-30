'use client';

import React from 'react';
import EnquiryForm from './EnquiryForm';

export default function ContactForm() {
    return (
        <EnquiryForm
            defaultProduct="Cotton"
            defaultEnquiryType="Single Order Quote"
            heading="Request a Quotation or Trade Enquiry"
            subheading="Complete the details below. Validated enquiries open directly in WhatsApp or your mail app addressed to Magray Textiles."
        />
    );
}
