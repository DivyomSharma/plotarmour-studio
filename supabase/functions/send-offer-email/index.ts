import { serve } from "https://deno.land/std@0.131.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

serve(async (req) => {
  try {
    const payload = await req.json()
    const record = payload.record // The newly inserted agreement row

    // Map database dates to clean string formats
    const startClean = new Date(record.start_date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
    const endClean = new Date(record.end_date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
    const signedClean = new Date(record.signed_date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })

    const stipendRow = `<tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #475569;">Compensation:</td><td style="color: #0f172a;">₹10,000 monthly stipend + uncapped bonus</td></tr>`
    const compensationParagraphs = `<p style="line-height: 1.6; color: #334155;">You will receive a ₹10,000 monthly stipend, provided you meet the minimum eligibility criterion of 2 successful client conversions in that month, plus a 10% bonus on every successful conversion after your first two. Further terms governing the internship, including the definition of a successful conversion, are provided in the Internship Agreement.</p>`

    // Role-specific summary, shown only for positions that have one. Keep the
    // duties in step with the role in src/content/studio.ts.
    const PM_DUTIES = [
      'Handle qualified prospects passed on by the Sales & Outreach team',
      'Run client calls and understand their business and workflows',
      'Demo and position Verity against each client\'s requirements',
      'Close qualified prospects',
      'Map each client\'s workflow and carry out its initial implementation in Verity',
      'Coordinate with the product and tech team, and turn client feedback into product improvements',
    ]
    const roleParagraphs = record.position === 'Product Manager Intern'
      ? `<h4 style="margin-top: 25px; color: #0f172a; font-family: 'Inter Tight', Arial, sans-serif;">Your role:</h4>
        <ul style="font-size: 13px; color: #475569; line-height: 1.6; padding-left: 20px;">${PM_DUTIES.map((d) => `<li>${d}</li>`).join('')}</ul>
        <p style="font-size: 13px; color: #475569; line-height: 1.5;">You will submit a daily report of your client calls, pipeline status, and implementation progress to the Founders' Office. Read the <a href="https://studio.plotarmour.in/handbook-pm" style="color: #334155;">Product Manager Handbook</a> before you start — it covers the role in detail.</p>`
      : ''

    // Compile the official letterhead HTML matching your design
    const htmlContent = `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1e293b; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;">
        <head>
          <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
        </head>
        
        <!-- Letterhead Header -->
        <table style="width: 100%; border-bottom: 2px solid #e2e8f0; padding-bottom: 15px;">
          <tr>
            <td style="vertical-align: middle;">
              <table border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="vertical-align: middle; padding-right: 8px;">
                    <img src="https://studio.plotarmour.in/logo-mark-black.png" alt="PlotArmour Logo" style="height: 24px; width: auto; display: block; border: none;" />
                  </td>
                  <td style="vertical-align: middle;">
                    <span style="font-size: 20px; font-weight: 700; letter-spacing: -0.01em; color: #000000; font-family: 'Inter Tight', Arial, sans-serif; line-height: 1;">PLOTARMOUR</span>
                  </td>
                </tr>
              </table>
            </td>
            <td style="text-align: right; font-size: 11px; line-height: 1.4; color: #64748b; font-family: 'Inter', Arial, sans-serif;">
              <strong>PlotArmour Studio</strong><br />
              studio.plotarmour.in<br />
              team@plotarmour.in
            </td>
          </tr>
        </table>

        <!-- Title -->
        <h2 style="text-align: center; margin-top: 30px; letter-spacing: 0.5px; color: #0f172a; font-family: 'Inter Tight', Arial, sans-serif;">Internship offer letter</h2>

        <!-- Details -->
        <p style="font-size: 13px; color: #334155;"><strong>Reference No:</strong> ${record.reference_no}</p>
        <p style="font-size: 13px; color: #334155;"><strong>Date:</strong> ${signedClean}</p>
        
        <p style="margin-top: 20px; color: #334155;">Dear ${record.full_name},</p>
        <p style="color: #334155;">We are pleased to offer you the opportunity to join <strong>PlotArmour Studio</strong> as a:</p>

        <table style="width: 100%; margin: 20px 0; border-collapse: collapse; font-size: 14px;">
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; width: 180px; color: #475569;">Position:</td><td style="color: #0f172a;">${record.position}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #475569;">Department:</td><td style="color: #0f172a;">${record.department}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #475569;">Location:</td><td style="color: #0f172a;">${record.location}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #475569;">Internship Duration:</td><td style="color: #0f172a;">${startClean} – ${endClean}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #475569;">Reporting To:</td><td style="color: #0f172a;">Divyom Sharma, Founder</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #475569;">Work Mode & Location:</td><td style="color: #0f172a;">${record.work_mode}</td></tr>
          ${stipendRow}
        </table>

        ${compensationParagraphs}

        ${roleParagraphs}

        <h4 style="margin-top: 25px; color: #0f172a; font-family: 'Inter Tight', Arial, sans-serif;">Confidentiality & Intellectual Property:</h4>
        <p style="font-size: 13px; color: #475569; line-height: 1.5;">All work, code, designs, strategies, and systems created during the internship remain the exclusive property of PlotArmour Studio. You agree to maintain strict confidentiality of all internal data during and after your internship period.</p>

        <!-- Signatures -->
        <table style="width: 100%; margin-top: 40px; border-top: 1px solid #e2e8f0; padding-top: 20px;">
          <tr>
            <td style="width: 50%; vertical-align: top;">
              <p style="font-size: 12px; color: #64748b; margin: 0;">For PlotArmour</p>
              <img src="https://studio.plotarmour.in/signature.png" alt="Divyom Sharma Signature" style="height: 45px; margin: 10px 0; display: block;" />
              <p style="font-size: 13px; font-weight: bold; margin: 0; color: #0f172a;">Divyom Sharma</p>
              <p style="font-size: 11px; color: #64748b; margin: 0;">Founder & Managing Director</p>
            </td>
            <td style="width: 50%; vertical-align: bottom; text-align: right;">
              <p style="font-size: 12px; color: #64748b; margin: 0;">Accepted & Digitally Signed By:</p>
              <p style="font-family: 'Courier New', monospace; font-size: 18px; font-style: italic; font-weight: bold; margin: 10px 0; color: #0f172a;">${record.signed_name}</p>
              <p style="font-size: 13px; font-weight: bold; margin: 0; color: #0f172a;">${record.full_name}</p>
              <p style="font-size: 11px; color: #64748b; margin: 0;">Intern Signature</p>
            </td>
          </tr>
        </table>

        <!-- Footer -->
        <p style="margin-top: 24px; font-size: 10px; line-height: 1.5; color: #94a3b8; text-align: center;">
          PlotArmour Studio · 31/44, Gali No. 1, Bhikam Singh Colony, Block 17, Vishwas Nagar, Shahdara, New Delhi, Delhi 110014, India · +91 8744069597<br />
          You're receiving this because you signed a PlotArmour Studio internship agreement.
          <a href="mailto:team@plotarmour.in?subject=unsubscribe" style="color: #94a3b8;">Unsubscribe</a>
        </p>
      </div>
    `

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'PlotArmour Careers <career@plotarmour.in>',
        to: record.email,
        cc: 'team@plotarmour.in',
        subject: `Signed Internship Offer Letter — ${record.full_name} (${record.reference_no})`,
        html: htmlContent,
        text: `Internship offer letter\n\nReference No: ${record.reference_no}\nDate: ${signedClean}\n\nDear ${record.full_name},\n\nWe are pleased to offer you the opportunity to join PlotArmour Studio as:\n\nPosition: ${record.position}\nDepartment: ${record.department}\nLocation: ${record.location}\nInternship Duration: ${startClean} – ${endClean}\nWork Mode & Location: ${record.work_mode}\nCompensation: ₹10,000 monthly stipend + uncapped bonus — further terms are provided in the Internship Agreement.\n\nSigned by: ${record.signed_name} (${record.full_name})\n\nFor PlotArmour\nDivyom Sharma\nFounder & Managing Director\n\nPlotArmour Studio · 31/44, Gali No. 1, Bhikam Singh Colony, Block 17, Vishwas Nagar, Shahdara, New Delhi, Delhi 110014, India · +91 8744069597\nUnsubscribe: mailto:team@plotarmour.in?subject=unsubscribe`,
        headers: {
          'List-Unsubscribe': '<mailto:team@plotarmour.in?subject=unsubscribe>',
          'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
        },
      }),
    })

    const resData = await response.json()
    return new Response(JSON.stringify(resData), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})
