/**
 * Copyright (c)
 *
 * @author Luis Quintero
 * @collaborator Lue Hang <www.luehangs.site>
 *
 * - pmType, Example: TOIL, TRA, TBR or Deficiency Report
 * - pmState, Example: Coming Due and Past Due or Submitted and Completed
 * - pmType and pmState will populate the web page title (when seen in a browser),
 *   the preheader text (shown next to email subject), the small left header message
 *   and the main email title
 * - days, represents the coming due or the past due days. If days is undefined, is
 *   considered as completed deficiency report, if is 0 is considered a Task which is Past Due
 */

/**
 * Function to create PM Email.
 *
 * @param {{
 *  pmType: string,
 *  pmState: string,
 *  deviceID?: string|number,
 *  vehicleName?: string|number,
 *  vin: string,
 *  buttonName: string|number,
 *  buttonHref: string,
 *  days?: string|number
 * }}
 * @returns {string} Returns the email string result.
 * @example
 
 *  let pmType = "TOIL", pmState = "Coming Due", deviceID = "4862035144",
 *  vin = "1HSDJSNR6FH715495", days = 5, buttonName = "PM Tool";
 *  console.log(pmEmailToString({ pmType, pmState, deviceID, vin, buttonName, days }));
 
 * console.log(pmEmailToString({ pmType: "TRA", pmState: "Coming Due", deviceID, vin, btnName, days: 0 }));
 *
 * console.log(pmEmailToString({ pmType: "TOIL", pmState: "Coming Due", deviceID, vin, btnName, days: 1 }));
 *
 * console.log(pmEmailToString({ pmType: "TRB", pmState: "Past Due", deviceID, vin, btnName, days: 88 }));
 *
 * console.log(pmEmailToString({ pmType: "TOIL", pmState: "Completed", deviceID, vin, btnName }));
 */
function pmEmailToString({
    pmType,
    pmState,
    deviceID,
    vehicleName,
    vin,
    buttonName,
    buttonHref = "#",
    days
}){
    let isOrHas, emailMessage, emailMessageEdit;
    if (pmType.includes("Report") || pmType.includes("report") || days === undefined) { //Deficiency Report
        isOrHas = "has a report";
        if (days === undefined) {
            pmType = "Deficiency Report";
        }
        if (pmState.includes("Submitted") || pmState.includes("submitted")) { //Submitted
            emailMessageEdit = "We want to inform you that a Deficiency Report was submitted by a company\'s stakeholder. If you would like to know more details about it, please press the button below to sign in:";
        } else { //completed
            emailMessageEdit = "We want to inform you that a Deficiency Report was completed by a company\'s technician. If you would like to know more details about it, please press the button below to sign in:";
        }
    } else { //PM Task
        isOrHas = "is";
        pmType = `${pmType} Task`;
        if (pmState.includes("Past") || pmState.includes("past")) { //Past Due
            emailMessage = "We want to inform you the outlined task is now <em>4 days</em> PAST DUE. This requires your IMMEDIATE attention, please press the button below to sign in and take action on the matter:";        
        } else { //Coming Due
            emailMessage = "We want to inform you that although the date is coming, you still have <em>4 days</em> to take care of the outlined task. If you would like to do it now, please press the button below to sign in and take action on the matter:";
        }
        switch (days) {
            case 0:
                pmState = "Past Due";
                emailMessageEdit = "We want to inform you the outlined task is now PAST DUE. This requires your IMMEDIATE attention, please press the button below to sign in and take action on the matter:";
                break;
            case 1:
                emailMessageEdit = emailMessage.replace("4 days", `${days} day`);
                break;
            default:
                emailMessageEdit = emailMessage.replace("4 days", `${days} days`);
        }
    }
    let topRightHeaderLink = 'View in browser';
    let bottomMsg = 'Do you need more help?';
    let bottomMsgLink = 'We are here, ready to talk';
    let footerMsg = 'You received this email because either you or a company\'s stakeholder requested to be notified about updates for this vehicle. If this email is not being displayed properly,';
    let footerMsgLink = 'view it in your browser';
    let footerMsg2 = 'Although we would be sorry to see you go, you can unsubscribe at any time and your name will be removed:';
    let footerMsg2Link = 'unsubscribe';
    let socialMsg = 'Follow us for updates';
    let htmlString = formatLiteral`<!DOCTYPE html>
<html style="width:100%;font-family:arial,'helvetica neue',helvetica,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;padding:0;Margin:0">
    <head>
    <meta charset=UTF-8>
    <meta content="width=device-width,initial-scale=1" name=viewport>
    <meta name=x-apple-disable-message-reformatting>
    <meta http-equiv=X-UA-Compatible content="IE=edge">
    <meta content="telephone=no" name=format-detection>
    <title>${pmType} ${pmState}</title>
    <!--[if (mso 16)]>
        <style type="text/css">
        a {text-decoration: none;}
        </style>
        <![endif]-->
    <!--[if gte mso 9]><style>sup { font-size: 100% !important; }</style><![endif]-->
    <style>
        @media only screen and (max-width:600px){
            a,ol li,p,ul li{
                font-size:16px!important;
                line-height:120%!important;
            }
            h1{
                font-size:30px!important;
                text-align:center;
                line-height:120%!important;
            }
            h2{
                font-size:26px!important;
                text-align:center;
                line-height:120% !important;
            }
            h3{
                font-size:20px!important;
                text-align:center;
                line-height:120%!important;
            }
            h1 a{
                font-size:30px!important;
            }
            h2 a{
                font-size:26px!important;
            }
            h3 a{font-size:20px!important;
            }
            .es-menu td a{
                font-size:16px!important;
            }
            .es-header-body a, .es-header-body ol li,.es-header-body p,.es-header-body ul li{
                font-size:16px!important;
            }
            .es-footer-body a,.es-footer-body ol li,.es-footer-body p,.es-footer-body ul li{
                font-size:16px!important;
            }
            .es-infoblock a,.es-infoblock ol li,.es-infoblock p,.es-infoblock ul li{
                font-size:12px!important;
            }
            *[class=gmail-fix]{
                display:none!important;
            }
            .es-m-txt-c,.es-m-txt-c h1,.es-m-txt-c h2,.es-m-txt-c h3{
                text-align:center!important;
            }
            .es-m-txt-r,.es-m-txt-r h1,.es-m-txt-r h2,.es-m-txt-r h3{
                text-align:right!important;
            }
            .es-m-txt-l,.es-m-txt-l h1,.es-m-txt-l h2,.es-m-txt-l h3{
                text-align:left!important;
            }
            .es-m-txt-c img,.es-m-txt-l img,.es-m-txt-r img{
                display:inline!important;
            }
            .es-button-border{
                display:block!important;
            }
            a.es-button{
                font-size:20px!important;
                display:block!important;
                border-width:10px 0 10px 0!important;
            }
            .es-btn-fw{
                border-width:10px 0!important;
                text-align:center!important;
            }
            .es-adaptive table,.es-btn-fw,.es-btn-fw-brdr,.es-left,.es-right{
                width:100%!important;
            }
            .es-content,.es-content table,.es-footer,.es-footer table,.es-header,.es-header table{
                width:100%!important;
                max-width:600px!important;
            }
            .es-adapt-td{
                display:block!important;
                width:100%!important;
            }
            .adapt-img{
                width:100%!important;
                height:auto!important;
            }
            .es-m-p0{
                padding:0!important;
            }
            .es-m-p0r{
                padding-right:0!important;
            }
            .es-m-p0l{
                padding-left:0!important;
            }
            .es-m-p0t{
                padding-top:0!important;
            }
            .es-m-p0b{
                padding-bottom:0!important;
            }
            .es-m-p20b{
                padding-bottom:20px!important;
            }
            .es-hidden,.es-mobile-hidden{
                display:none!important;
            }
            .es-desk-hidden{
                display:table-row!important;
                width:auto!important;
                overflow:visible!important;
                float:none!important;
                max-height:inherit!important;
                line-height:inherit!important;
            }
            .es-desk-menu-hidden{
                display:table-cell!important;
            }
            .esd-block-html table,table.es-table-not-adapt{
                width:auto!important;
            }
            table.es-social{
                display:inline-block!important;
            }
            table.es-social td{
                display:inline-block!important;
            }
        }
    </style>
    </head>
    <body style="width:100%;font-family:arial,'helvetica neue',helvetica,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;padding:0;Margin:0">
    <span class=esd-hidden-preheader style=display:none!important;font-size:0;line-height:0;color:#fff;visibility:hidden;opacity:0;height:0;width:0;mso-hide:all>${pmType} ${pmState}</span>
    <div class=es-wrapper-color style=background-color:#f6f6f6>
        <!--[if gte mso 9]>
            <v:background xmlns:v="urn:schemas-microsoft-com:vml" fill="t">
                <v:fill type="tile" color="#f6f6f6"></v:fill>
            </v:background>
        <![endif]-->
        <table class=es-wrapper width=100% cellspacing=0 cellpadding=0 style="mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;padding:0;Margin:0;width:100%;height:100%;background-repeat:repeat;background-position:center top" height=100%>
            <tbody>
                <tr style=border-collapse:collapse>
                    <td class=esd-email-paddings valign=top style=padding:0;Margin:0>
                        <table cellpadding=0 cellspacing=0 class="es-header esd-header-popover" align=center style="mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top;table-layout:fixed" width=100% bgcolor=transparent>
                            <tbody>
                                <tr style=border-collapse:collapse>
                                    <td class=esd-stripe align=center esd-custom-block-id=113762 style=padding:0;Margin:0>
                                        <table class=es-header-body style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:transparent width=600 cellspacing=0 cellpadding=0 align=center bgcolor=transparent>
                                            <tbody>
                                                <tr style=border-collapse:collapse>
                                                    <td class="esd-structure es-p15t es-p15b es-p10r es-p10l" align=left esd-custom-block-id=113737 style=padding:0;Margin:0;padding-left:10px;padding-right:10px;padding-top:15px;padding-bottom:15px>
                                                    <!--[if mso]><table width="580" cellpadding="0" cellspacing="0"><tr><td width="282" valign="top"><![endif]-->
                                                        <table class=es-left cellspacing=0 cellpadding=0 align=left style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;float:left>
                                                            <tbody>
                                                                <tr style=border-collapse:collapse>
                                                                    <td class=esd-container-frame width=282 align=left style=padding:0;Margin:0>
                                                                        <table width=100% cellspacing=0 cellpadding=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                                            <tbody>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td class="esd-block-text es-m-txt-c" align=left bgcolor=transparent style=padding:0;Margin:0>
                                                                                        <p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;line-height:120%;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;color:#ccc;font-size:13px">${pmType} ${pmState}</p>
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                        <!--[if mso]></td><td width="20"></td><td width="278" valign="top"><![endif]-->
                                                        <table class=es-right cellspacing=0 cellpadding=0 align=right style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;float:right>
                                                            <tbody>
                                                                <tr style=border-collapse:collapse>
                                                                    <td class=esd-container-frame width=278 align=left style=padding:0;Margin:0>
                                                                        <table width=100% cellspacing=0 cellpadding=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                                            <tbody>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td align=right class="esd-block-text es-m-txt-c" esd-links-color=#9fc963 style=padding:0;Margin:0>
                                                                                        <p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:120%;color:#333;font-size:14px"><a href=https:// class=view target=_blank style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;color:#9fc963;font-size:12px"><span style=font-size:13px></span>${topRightHeaderLink}</a></p>
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                        <!--[if mso]></td></tr></table><![endif]-->
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <table cellpadding=0 cellspacing=0 class=es-content align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
                            <tbody>
                                <tr style=border-collapse:collapse>
                                    <td class=esd-stripe align=center style=padding:0;Margin:0>
                                        <table bgcolor=#ffffff class=es-content-body align=center cellpadding=0 cellspacing=0 width=600 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:#fff>
                                            <tbody>
                                                <tr style=border-collapse:collapse>
                                                    <td class="es-p20t es-p20r es-p20l esd-structure" align=left style=padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px>
                                                        <table cellpadding=0 cellspacing=0 width=100% style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                            <tbody>
                                                                <tr style=border-collapse:collapse>
                                                                    <td class=esd-container-frame width=560 valign=top align=center esd-custom-block-id=113763 style=padding:0;Margin:0>
                                                                        <table style=mso-table-lspace:0;mso-table-rspace:0;border-spacing:0;background-color:#fff;border-radius:4px;border-collapse:separate width=100% cellspacing=0 cellpadding=0 bgcolor=#ffffff>
                                                                            <tbody>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td class="esd-block-text es-p35t es-p5b es-p30r es-p30l es-m-txt-c" align=center style=padding:0;Margin:0;padding-bottom:5px;padding-left:30px;padding-right:30px;padding-top:35px>
                                                                                        <h1 style="Margin:0;line-height:120%;mso-line-height-rule:exactly;font-style:normal;font-weight:400;color:#333;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;font-size:46px">${pmType} ${pmState}</h1>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td class="esd-block-spacer es-p5t es-p5b es-p20r es-p20l" bgcolor=#ffffff align=center style=padding:0;Margin:0;padding-top:5px;padding-bottom:5px;padding-left:20px;padding-right:20px;font-size:0>
                                                                                        <table width=100% height=100% cellspacing=0 cellpadding=0 border=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                                                            <tbody>
                                                                                                <tr style=border-collapse:collapse>
                                                                                                    <td style="padding:0;Margin:0;border-bottom:7px solid #fff;background:none 0 0 repeat scroll transparent;height:1px;width:100%;margin:0" width=100% height=1></td>
                                                                                                </tr>
                                                                                            </tbody>
                                                                                        </table>
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <table cellpadding=0 cellspacing=0 class=es-content align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
                            <tbody>
                                <tr style=border-collapse:collapse>
                                    <td class=esd-stripe align=center bgcolor=#9fc963 style=padding:0;Margin:0;background-color:#9fc963>
                                        <table bgcolor=#ffffff class=es-content-body align=center cellpadding=0 cellspacing=0 width=600 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:#fff>
                                            <tbody>
                                                <tr style=border-collapse:collapse>
                                                    <td class="es-p20t es-p20r es-p20l esd-structure" align=left style=padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px>
                                                        <table cellpadding=0 cellspacing=0 width=100% style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                            <tbody>
                                                                <tr style=border-collapse:collapse>
                                                                    <td class=esd-container-frame width=560 valign=top align=center esd-custom-block-id=113764 style=padding:0;Margin:0>
                                                                        <table style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:#fff width=100% cellspacing=0 cellpadding=0 bgcolor=#ffffff>
                                                                            <tbody>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td class="esd-block-text es-p20t es-p15b es-p30r es-p30l es-m-txt-l" bgcolor=#ffffff align=left style=padding:0;Margin:0;padding-bottom:15px;padding-top:20px;padding-left:30px;padding-right:30px>
                                                                                        <p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;line-height:120%;color:#333;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;font-size:18px">Your Device ID: <u>${deviceID}</u> with corresponding<br>VIN: <u>${vin}</u> ${isOrHas} ${pmState}.</p>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td class="esd-block-text es-p20t es-p20b es-p30r es-p30l es-m-txt-l" bgcolor=#ffffff align=left style=padding:0;Margin:0;padding-top:20px;padding-bottom:20px;padding-left:30px;padding-right:30px>
                                                                                        <p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;line-height:120%;color:#333;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;font-size:17px;text-align:justify">${emailMessageEdit}</p>
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <table cellpadding=0 cellspacing=0 class=es-content align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
                            <tbody>
                                <tr style=border-collapse:collapse>
                                    <td class=esd-stripe align=center style=padding:0;Margin:0>
                                        <table bgcolor=#ffffff class=es-content-body align=center cellpadding=0 cellspacing=0 width=600 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:#fff>
                                            <tbody>
                                                <tr style=border-collapse:collapse>
                                                    <td class="esd-structure es-p5b es-p30r es-p30l" align=left esd-custom-block-id=113765 style=padding:0;Margin:0;padding-bottom:5px;padding-left:30px;padding-right:30px>
                                                        <table width=100% cellspacing=0 cellpadding=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                            <tbody>
                                                                <tr style=border-collapse:collapse>
                                                                    <td class=esd-container-frame width=540 valign=top align=center style=padding:0;Margin:0>
                                                                        <table width=100% cellspacing=0 cellpadding=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                                            <tbody>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td class="esd-block-button es-p40t es-p40b es-p10r es-p10l es-m-txt-c" align="center" style="padding:0;Margin:0;padding-left:10px;padding-right:10px;padding-top:40px;padding-bottom:40px">
                                                                                        <a href=https://www.cyntrx.com class="es-button" target="_blank" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;border-style:solid;display:inline-block;border-radius:30px;font-size:18px;font-weight:400;font-style:normal;line-height:120%;color:#fff;width:auto;text-align:center;border-width:15px 25px;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;background:#9fc963;border-color:#9fc963;mso-style-priority:100;text-decoration:none">
                                                                                            &nbsp;&nbsp;&nbsp;&nbsp;<span class="es-button-border" style="border-style:solid solid solid solid;border-width:0 0 2px 0;display:inline-block;border-radius:30px;width:auto;border-color:#9fc963;background:#9fc963">${buttonName}</span>&nbsp;&nbsp;&nbsp;&nbsp;			
                                                                                        </a>
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <table cellpadding=0 cellspacing=0 class=es-content align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
                            <tbody>
                                <tr style=border-collapse:collapse>
                                    <td class=esd-stripe align=center esd-custom-block-id=113769 style=padding:0;Margin:0>
                                        <table class=es-content-body style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:transparent width=600 cellspacing=0 cellpadding=0 align=center bgcolor=transparent>
                                            <tbody>
                                                <tr style=border-collapse:collapse>
                                                    <td class=esd-structure align=left style=padding:0;Margin:0>
                                                        <table width=100% cellspacing=0 cellpadding=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                            <tbody>
                                                                <tr style=border-collapse:collapse>
                                                                    <td class=esd-container-frame width=600 valign=top align=center esd-custom-block-id=113766 style=padding:0;Margin:0>
                                                                        <table style=mso-table-lspace:0;mso-table-rspace:0;border-spacing:0;background-color:#c0ede0;border-radius:4px;border-collapse:separate width=100% cellspacing=0 cellpadding=0 bgcolor=#c0ede0>
                                                                            <tbody>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td class="esd-block-text es-p30t es-p30r es-p30l" align=center style=padding:0;Margin:0;padding-top:30px;padding-left:30px;padding-right:30px>
                                                                                        <h3 style="Margin:0;line-height:120%;mso-line-height-rule:exactly;font-style:normal;font-weight:400;color:#111;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;font-size:18px">${bottomMsg}</h3>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td class="esd-block-text es-p30b es-p30r es-p30l" esdev-links-color=#66bb7f align=center esd-links-color=#66bb7f style=padding:0;Margin:0;padding-bottom:30px;padding-left:30px;padding-right:30px><a target=_blank href=https://www.cyntrx.com style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#66bb7f;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;font-size:16px">${bottomMsgLink}</a></td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <table cellpadding=0 cellspacing=0 class=es-footer align=center style="mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top;table-layout:fixed" width=100% bgcolor=transparent>
                            <tbody>
                                <tr style=border-collapse:collapse>
                                    <td class=esd-stripe align=center esd-custom-block-id=113770 style=padding:0;Margin:0>
                                        <table class=es-footer-body width=600 cellspacing=0 cellpadding=0 align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:transparent bgcolor=transparent>
                                            <tbody>
                                                <tr style=border-collapse:collapse>
                                                    <td class="esd-structure es-p10b es-p30r es-p30l" align=left style=padding:0;Margin:0;padding-bottom:10px;padding-left:30px;padding-right:30px>
                                                        <table width=100% cellspacing=0 cellpadding=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                            <tbody>
                                                                <tr style=border-collapse:collapse>
                                                                    <td class=esd-container-frame width=540 valign=top align=center style=padding:0;Margin:0>
                                                                        <table width=100% cellspacing=0 cellpadding=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                                            <tbody>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td align=left class="esd-block-text es-p10t" esd-links-underline=none esd-links-color=#9fc963 style=padding:0;Margin:0;padding-top:15px>
                                                                                        <p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;line-height:120%;color:#333;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;font-size:14px">${footerMsg} <strong><a class=view target=_blank href=https:// style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:none;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;font-size:14px;color:#9fc963">${footerMsgLink}</a></strong>.</p>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td align=left class="esd-block-text es-p10t" esd-links-color=#9fc963 style=padding:0;Margin:0;padding-top:10px>
                                                                                        <p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;color:#333;line-height:120%;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;font-size:14px">${footerMsg2} <strong><a target=_blank class=unsubscribe href="" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;font-family:helvetica,helvetica neue,arial,verdana,sans-serif;font-size:14px;color:#9fc963">${footerMsg2Link}</a></strong>.</p>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td class="esd-block-text es-p10t" align=left style=padding:0;Margin:0;padding-top:10px>
                                                                                        <p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;line-height:120%;color:#333;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif;font-size:14px">Cyntrx - 1302 South Broadway St. - De Pere, WI - 54115</p>
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <table cellpadding=0 cellspacing=0 class=es-content align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
                            <tbody>
                                <tr style=border-collapse:collapse>
                                    <td class=esd-stripe align=center style=padding:0;Margin:0>
                                        <table bgcolor=transparent class=es-content-body align=center cellpadding=0 cellspacing=0 width=600 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:transparent>
                                            <tbody>
                                                <tr style=border-collapse:collapse>
                                                    <td class="esd-structure es-p10t es-p20r es-p20l" align=left bgcolor=transparent style=padding:0;Margin:0;padding-top:10px;padding-left:20px;padding-right:20px;background-color:transparent>
                                                        <table cellpadding=0 cellspacing=0 width=100% style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                            <tbody>
                                                                <tr style=border-collapse:collapse>
                                                                    <td width=560 class=esd-container-frame align=center valign=top style=padding:0;Margin:0>
                                                                        <table cellpadding=0 cellspacing=0 width=100% style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                                            <tbody>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td align=center class=esd-block-text bgcolor=transparent style=padding:0;Margin:0>
                                                                                        <p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:120%;color:#ccc">&nbsp;<strong><span style="font-size:16px;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif">&nbsp;&nbsp;</span><span style="font-size:13px;font-family:helvetica,'helvetica neue',arial,verdana,sans-serif">${socialMsg}</span></strong></p>
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <table class="esd-footer-popover es-content" cellspacing=0 cellpadding=0 align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
                            <tbody>
                                <tr style=border-collapse:collapse>
                                    <td class=esd-stripe align=center style=padding:0;Margin:0>
                                        <table class=es-content-body style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:transparent width=600 cellspacing=0 cellpadding=0 align=center bgcolor=transparent>
                                            <tbody>
                                                <tr style=border-collapse:collapse>
                                                    <td class="esd-structure es-p30b es-p20r es-p20l" align=left style=padding:0;Margin:0;padding-left:20px;padding-right:20px;padding-bottom:15px>
                                                        <table width=100% cellspacing=0 cellpadding=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                            <tbody>
                                                                <tr style=border-collapse:collapse>
                                                                    <td class="es-m-p20b esd-container-frame" width=560 align=center esd-custom-block-id=113823 style=padding:0;Margin:0>
                                                                        <table width=100% cellspacing=0 cellpadding=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                                            <tbody>
                                                                                <tr style=border-collapse:collapse>
                                                                                    <td class="esd-block-social es-p15t es-p10l es-m-txt-c" align=center style=padding:0;Margin:0;padding-left:10px;padding-top:15px;font-size:0;background-color:transparent bgcolor=transparent>
                                                                                        <table class="es-table-not-adapt es-social" cellspacing=0 cellpadding=0 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0>
                                                                                            <tbody>
                                                                                                <tr style=border-collapse:collapse>
                                                                                                    <td class=es-p10r valign=top align=center esd-tmp-icon-type=facebook style=padding:0;Margin:0;padding-right:10px><a target=_blank href=https://www.facebook.com/CyntrX/ style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial,'helvetica neue',helvetica,sans-serif;font-size:14px;text-decoration:underline;color:#1376c8"><img title=Facebook src=https://fduqea.stripocdn.email/content/assets/img/social-icons/circle-gray/facebook-circle-gray.png alt=Fb width=32 height=32 style=display:block;border:0;outline:0;text-decoration:none;-ms-interpolation-mode:bicubic></a></td>
                                                                                                    <td class=es-p10r valign=top align=center esd-tmp-icon-type=twitter style=padding:0;Margin:0;padding-right:10px><a target=_blank href="https://twitter.com/cyntrx?lang=en" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial,'helvetica neue',helvetica,sans-serif;font-size:14px;text-decoration:underline;color:#1376c8"><img title=Twitter src=https://fduqea.stripocdn.email/content/assets/img/social-icons/circle-gray/twitter-circle-gray.png alt=Tw width=32 height=32 style=display:block;border:0;outline:0;text-decoration:none;-ms-interpolation-mode:bicubic></a></td>
                                                                                                    <td class=es-p10r valign=top align=center esd-tmp-icon-type=linkedin style=padding:0;Margin:0;padding-right:10px><a target=_blank href=https://www.linkedin.com/company/cyntrx style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial,'helvetica neue',helvetica,sans-serif;font-size:14px;text-decoration:underline;color:#1376c8"><img title=Linkedin src=https://fduqea.stripocdn.email/content/assets/img/social-icons/circle-gray/linkedin-circle-gray.png alt=In width=32 height=32 style=display:block;border:0;outline:0;text-decoration:none;-ms-interpolation-mode:bicubic></a></td>
                                                                                                    <td valign=top align=center esd-tmp-icon-type=youtube style=padding:0;Margin:0><a target=_blank href=https://www.youtube.com/channel/UC_EuG0asi8gB-HNSaOwVwpw style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial,'helvetica neue',helvetica,sans-serif;font-size:14px;text-decoration:underline;color:#1376c8"><img title=Youtube src=https://fduqea.stripocdn.email/content/assets/img/social-icons/circle-gray/youtube-circle-gray.png alt=Yt width=32 height=32 style=display:block;border:0;outline:0;text-decoration:none;-ms-interpolation-mode:bicubic></a></td>
                                                                                                </tr>
                                                                                            </tbody>
                                                                                        </table>
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>
                                                <tr style="border-collapse: collapse;">
                                                    <td class="esd-structure es-p20r" align="left" style="padding: 0; Margin: 0; padding-right: 20px;">
                                                        <table cellpadding="0" cellspacing="0" width="100%" style="mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse; border-spacing: 0px;">
                                                            <tbody>
                                                                <tr style="border-collapse: collapse;">
                                                                    <td width="320" class="esd-container-frame" align="center" valign="top" style="padding: 0; Margin: 0;">
                                                                        <table cellpadding="0" cellspacing="0" width="100%" style="mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse; border-spacing: 0px;">
                                                                            <tbody>
                                                                                <tr style="border-collapse: collapse;">
                                                                                    <td align="center" class="esd-block-image es-p15b es-p30l" style="padding: 0; Margin: 0; padding-bottom: 15px; padding-left: 30px; font-size: 0px;"><a target="_blank" style="-webkit-text-size-adjust: none; -ms-text-size-adjust: none; mso-line-height-rule: exactly; font-family: arial, 'helvetica neue', helvetica, sans-serif; font-size: 12px; text-decoration: underline; color: #1376c8;"><img class="adapt-img" src="https://fduqea.stripocdn.email/content/guids/CABINET_d9c6c0b375729e87f95f77d378e43a21/images/21141589579962322.png" alt="Cyntrx Logo" style="border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; display: block;" title="Cyntrx Logo" width="106"></a></td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    </body>
    
</html>`;
	return htmlString;
}

var style = `<style>
    @media only screen and (max-width:600px){
        a,ol li,p,ul li{
            font-size:16px!important;
            line-height:120%!important;
        }
        h1{
            font-size:30px!important;
            text-align:center;
            line-height:120%!important;
        }
        h2{
            font-size:26px!important;
            text-align:center;
            line-height:120% !important;
        }
        h3{
            font-size:20px!important;
            text-align:center;
            line-height:120%!important;
        }
        h1 a{
            font-size:30px!important;
        }
        h2 a{
            font-size:26px!important;
        }
        h3 a{font-size:20px!important;
        }
        .es-menu td a{
            font-size:16px!important;
        }
        .es-header-body a, .es-header-body ol li,.es-header-body p,.es-header-body ul li{
            font-size:16px!important;
        }
        .es-footer-body a,.es-footer-body ol li,.es-footer-body p,.es-footer-body ul li{
            font-size:16px!important;
        }
        .es-infoblock a,.es-infoblock ol li,.es-infoblock p,.es-infoblock ul li{
            font-size:12px!important;
        }
        *[class=gmail-fix]{
            display:none!important;
        }
        .es-m-txt-c,.es-m-txt-c h1,.es-m-txt-c h2,.es-m-txt-c h3{
            text-align:center!important;
        }
        .es-m-txt-r,.es-m-txt-r h1,.es-m-txt-r h2,.es-m-txt-r h3{
            text-align:right!important;
        }
        .es-m-txt-l,.es-m-txt-l h1,.es-m-txt-l h2,.es-m-txt-l h3{
            text-align:left!important;
        }
        .es-m-txt-c img,.es-m-txt-l img,.es-m-txt-r img{
            display:inline!important;
        }
        .es-button-border{
            display:block!important;
        }
        a.es-button{
            font-size:20px!important;
            display:block!important;
            border-width:10px 0 10px 0!important;
        }
        .es-btn-fw{
            border-width:10px 0!important;
            text-align:center!important;
        }
        .es-adaptive table,.es-btn-fw,.es-btn-fw-brdr,.es-left,.es-right{
            width:100%!important;
        }
        .es-content,.es-content table,.es-footer,.es-footer table,.es-header,.es-header table{
            width:100%!important;
            max-width:600px!important;
        }
        .es-adapt-td{
            display:block!important;
            width:100%!important;
        }
        .adapt-img{
            width:100%!important;
            height:auto!important;
        }
        .es-m-p0{
            padding:0!important;
        }
        .es-m-p0r{
            padding-right:0!important;
        }
        .es-m-p0l{
            padding-left:0!important;
        }
        .es-m-p0t{
            padding-top:0!important;
        }
        .es-m-p0b{
            padding-bottom:0!important;
        }
        .es-m-p20b{
            padding-bottom:20px!important;
        }
        .es-hidden,.es-mobile-hidden{
            display:none!important;
        }
        .es-desk-hidden{
            display:table-row!important;
            width:auto!important;
            overflow:visible!important;
            float:none!important;
            max-height:inherit!important;
            line-height:inherit!important;
        }
        .es-desk-menu-hidden{
            display:table-cell!important;
        }
        .esd-block-html table,table.es-table-not-adapt{
            width:auto!important;
        }
        table.es-social{
            display:inline-block!important;
        }
        table.es-social td{
            display:inline-block!important;
        }
    }
</style>`;

function header(children) {
    return `<table cellpadding=0 cellspacing=0 class="es-header esd-header-popover" align=center style="mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top;table-layout:fixed" width=100% bgcolor=transparent>
        <tbody>
            <tr style=border-collapse:collapse>
                <td class=esd-stripe align=center esd-custom-block-id=113762 style=padding:0;Margin:0>
                    ${children}
                </td>
            </tr>
        </tbody>
    </table>`;
}

function headerBody(children) {
    return `<table cellpadding=0 cellspacing=0 class=es-content align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
        <tbody>
            <tr style=border-collapse:collapse>
                <td class=esd-stripe align=center style=padding:0;Margin:0>
                    <table bgcolor=#ffffff class=es-content-body align=center cellpadding=0 cellspacing=0 width=600 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:#fff>
                        <tbody>
                            <tr style=border-collapse:collapse>
                                <td class="es-p20t es-p20r es-p20l esd-structure" align=left style=padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px>
                                    ${children}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>`;
}

function mainBody(children) {
    return `<table cellpadding=0 cellspacing=0 class=es-content align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
        <tbody>
            <tr style=border-collapse:collapse>
                <td class=esd-stripe align=center bgcolor=#9fc963 style=padding:0;Margin:0;background-color:#9fc963>
                    <table bgcolor=#ffffff class=es-content-body align=center cellpadding=0 cellspacing=0 width=600 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:#fff>
                        <tbody>
                            <tr style=border-collapse:collapse>
                                <td class="es-p20t es-p20r es-p20l esd-structure" align=left style=padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px>
                                    ${children}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>`;
}

function actionBody(children) {
    return `<table cellpadding=0 cellspacing=0 class=es-content align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
        <tbody>
            <tr style=border-collapse:collapse>
                <td class=esd-stripe align=center style=padding:0;Margin:0>
                    <table bgcolor=#ffffff class=es-content-body align=center cellpadding=0 cellspacing=0 width=600 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:#fff>
                        <tbody>
                            <tr style=border-collapse:collapse>
                                <td class="esd-structure es-p5b es-p30r es-p30l" align=left esd-custom-block-id=113765 style=padding:0;Margin:0;padding-bottom:5px;padding-left:30px;padding-right:30px>
                                    ${children}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>`;
}

function footerBody(children) {
    return `<table cellpadding=0 cellspacing=0 class=es-content align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
        <tbody>
            <tr style=border-collapse:collapse>
                <td class=esd-stripe align=center esd-custom-block-id=113769 style=padding:0;Margin:0>
                    <table class=es-content-body style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:transparent width=600 cellspacing=0 cellpadding=0 align=center bgcolor=transparent>
                        <tbody>
                            <tr style=border-collapse:collapse>
                                <td class=esd-structure align=left style=padding:0;Margin:0>
                                    ${children}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>`;
}

function footer(children) {
    return `<table cellpadding=0 cellspacing=0 class=es-footer align=center style="mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top;table-layout:fixed" width=100% bgcolor=transparent>
        <tbody>
            <tr style=border-collapse:collapse>
                <td class=esd-stripe align=center esd-custom-block-id=113770 style=padding:0;Margin:0>
                    <table class=es-footer-body width=600 cellspacing=0 cellpadding=0 align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:transparent bgcolor=transparent>
                        <tbody>
                            <tr style=border-collapse:collapse>
                                <td class="esd-structure es-p10b es-p30r es-p30l" align=left style=padding:0;Margin:0;padding-bottom:10px;padding-left:30px;padding-right:30px>
                                    ${children}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>`;
}

function footerTwo(children) {
    return `<table cellpadding=0 cellspacing=0 class=es-content align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
        <tbody>
            <tr style=border-collapse:collapse>
                <td class=esd-stripe align=center style=padding:0;Margin:0>
                    <table bgcolor=transparent class=es-content-body align=center cellpadding=0 cellspacing=0 width=600 style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:transparent>
                        <tbody>
                            <tr style=border-collapse:collapse>
                                <td class="esd-structure es-p10t es-p20r es-p20l" align=left bgcolor=transparent style=padding:0;Margin:0;padding-top:10px;padding-left:20px;padding-right:20px;background-color:transparent>
                                    ${children}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>`;
}

function footerThree(children) {
    return `<table class="esd-footer-popover es-content" cellspacing=0 cellpadding=0 align=center style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;width:100%;table-layout:fixed width=100%>
        <tbody>
            <tr style=border-collapse:collapse>
                <td class=esd-stripe align=center style=padding:0;Margin:0>
                    <table class=es-content-body style=mso-table-lspace:0;mso-table-rspace:0;border-collapse:collapse;border-spacing:0;background-color:transparent width=600 cellspacing=0 cellpadding=0 align=center bgcolor=transparent>
                        <tbody>
                            <tr style=border-collapse:collapse>
                                <td class="esd-structure es-p30b es-p20r es-p20l" align=left style=padding:0;Margin:0;padding-left:20px;padding-right:20px;padding-bottom:30px>
                                    ${children}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>`;
}

function formatLiteral(literals, ...substitutions) {
	let result = "";
	for (let i = 0; i < substitutions.length; i++) {
		result += literals[i];
		result += substitutions[i];
	}
	// add the last literal
	result += literals[literals.length - 1];
	return result;
}

module.exports = pmEmailToString;
