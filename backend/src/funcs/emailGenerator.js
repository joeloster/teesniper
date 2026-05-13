function formatDate(dateStr) {
	return new Intl.DateTimeFormat("sv-SE", {
		day: "numeric",
		month: "long",
		year: "numeric",
	}).format(new Date(dateStr));
}

function emailGenerator(course, date, watch, matchingTimes) {
	return `
        <div style="max-width:520px;margin:0 auto;font-family:sans-serif;background:#ffffff;border:1px solid #d4e2d8;border-radius:12px;overflow:hidden;">

        <div style="background:#407d50;padding:20px 28px;">
            <span style="color:#fff;font-size:20px;font-weight:500;">TeeSniper</span>
        </div>

        <div style="padding:28px;background:#ffffff;">
            <p style="font-size:15px;color:#1f2e24;margin:0 0 20px;">Hej! Nu finns det tillgängliga starttider som du bevakat på</p>

            <div style="background:#f2f7f4;border-radius:8px;padding:16px 20px;margin-bottom:20px;border-left:3px solid #407d50;">
            <p style="font-size:12px;color:#6b8f75;margin:0 0 4px;text-transform:uppercase;letter-spacing:0.05em;">Golfklubb</p>
            <p style="font-size:16px;font-weight:500;color:#1f2e24;margin:0;">${course.club_name}</p>
            </div>

            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
            <tr>
                <td width="50%" valign="top" style="padding-right:6px;padding-bottom:12px;">
                <div style="background:#f2f7f4;border-radius:8px;padding:14px 16px;height:100%;box-sizing:border-box;">
                    <p style="font-size:12px;color:#6b8f75;margin:0 0 4px;text-transform:uppercase;letter-spacing:0.05em;">Bana</p>
                    <p style="font-size:14px;font-weight:500;color:#1f2e24;margin:0;">${course.name}</p>
                </div>
                </td>
                <td width="50%" valign="top" style="padding-left:6px;padding-bottom:12px;">
                <div style="background:#f2f7f4;border-radius:8px;padding:14px 16px;height:100%;box-sizing:border-box;">
                    <p style="font-size:12px;color:#6b8f75;margin:0 0 4px;text-transform:uppercase;letter-spacing:0.05em;">Datum</p>
                    <p style="font-size:14px;font-weight:500;color:#1f2e24;margin:0;">${formatDate(date)}</p>
                </div>
                </td>
            </tr>
            <tr>
                <td width="50%" style="padding-right:6px;padding-bottom:12px;">
                <div style="background:#f2f7f4;border-radius:8px;padding:14px 16px;">
                    <p style="font-size:12px;color:#6b8f75;margin:0 0 4px;text-transform:uppercase;letter-spacing:0.05em;">Spelare</p>
                    <p style="font-size:14px;font-weight:500;color:#1f2e24;margin:0;">${watch.players} st</p>
                </div>
                </td>
                <td width="50%" style="padding-left:6px;padding-bottom:12px;"></td>
            </tr>
            <tr>
                <td colspan="2">
                <div style="background:#f2f7f4;border-radius:8px;padding:14px 16px;">
                    <p style="font-size:12px;color:#6b8f75;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.05em;">Tider</p>
                    <p style="margin:0;">${matchingTimes
						.map(
							(t) =>
								`<span style="display:inline-block;background:#dceee2;color:#2a5c36;border-radius:4px;padding:2px 8px;font-size:13px;font-weight:500;margin:2px 2px 2px 0;">${t}</span>`,
						)
						.join("")}</p>
                </div>
                </td>
            </tr>
            </table>

            <a href="${course.origin_url}" style="display:block;background:#407d50;color:#fff;text-align:center;padding:13px;border-radius:8px;font-size:15px;font-weight:500;text-decoration:none;">
            Gå till klubbens hemsida →
            </a>

            <p style="font-size:12px;color:#8faa96;margin:20px 0 0;text-align:center;">
            Du får detta mejl eftersom du har en aktiv bevakning i TeeSniper.
            </p>
        </div>

        </div>
	`;
}

export default emailGenerator;
