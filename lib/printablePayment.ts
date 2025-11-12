import jsPDF from 'jspdf';
import { format } from 'date-fns';
import { Earning } from '@/lib/db-types';
import { es } from 'date-fns/locale';
export const generatePaymentPDF = async (earning: Earning): Promise<void> => {
  try {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    let yPosition = 25;

    const primaryColor = [0, 0, 0];
    const secondaryColor = [100, 100, 100];
    const accentColor = [0, 0, 0];

    try {
      const logoUrl = '/images/logo.png';
      const logoResponse = await fetch(logoUrl);
      const logoBlob = await logoResponse.blob();
      const logoDataUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(logoBlob);
      });

      pdf.addImage(logoDataUrl, 'PNG', 10, 0, 30, 30);
      yPosition = 20;

    } catch (logoError) {
      console.warn('No se pudo cargar el logo, continuando sin él:', logoError);
    }

    pdf.setFontSize(18);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    pdf.text('Rentaflex Recibo', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 8;

    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    
    pdf.text(`${earning.ciudad}, ${earning.pais}`, pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 4;
    
    if (earning.telefono_host) {
      pdf.text(earning.telefono_host, pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 4;
    }
    
    if (earning.email_host) {
      pdf.text(earning.email_host, pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 4;
    }
    
    pdf.text('www.rentaflex.com', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 12;

    pdf.setDrawColor(200, 200, 200);
    pdf.line(20, yPosition, pageWidth - 20, yPosition);
    yPosition += 8;

    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    pdf.text('PAGADO POR', 20, yPosition);
    yPosition += 6;

    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`${earning.nombre_huesped} ${earning.apellido_huesped}`, 20, yPosition);
    yPosition += 4;
    
    if (earning.email_huesped) {
      pdf.text(earning.email_huesped, 20, yPosition);
      yPosition += 12;
    }

    pdf.setDrawColor(200, 200, 200);
    pdf.line(20, yPosition, pageWidth - 20, yPosition);
    yPosition += 8;

    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'bold');
    pdf.text('DETALLES DE LA RESERVA', 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);

    pdf.text('Check-in', 20, yPosition);
    pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    pdf.text(format(new Date(earning.fecha_entrada), 'EEEE, dd LLLL yyyy', { locale: es }), 60, yPosition);
    yPosition += 5;

    pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    pdf.text('Check-out', 20, yPosition);
    pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    pdf.text(format(new Date(earning.fecha_salida), 'EEEE, dd LLLL yyyy', { locale: es }), 60, yPosition);
    yPosition += 5;

    pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    pdf.text('Alojamiento', 20, yPosition);
    pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    pdf.text(`${earning.noches_reservadas+1} noches, ${earning.titulo_alojamiento}`, 60, yPosition);
    yPosition += 12;

    pdf.setDrawColor(200, 200, 200);
    pdf.line(20, yPosition, pageWidth - 20, yPosition);
    yPosition += 8;

   
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'bold');
    pdf.text('RECIBO #', pageWidth - 60, yPosition, { align: 'right' });
    pdf.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    const numeroFormateado = earning.id_pago.toString().padStart(9, '0');

    pdf.text(numeroFormateado, pageWidth - 20, yPosition, { align: 'right' });
    yPosition += 5;

    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    pdf.text('FECHA DEL RECIBO', pageWidth - 60, yPosition, { align: 'right' });
    pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    pdf.text(format(new Date(earning.fecha_pago), 'dd-MM-yyyy'), pageWidth - 20, yPosition, { align: 'right' });
    yPosition += 15;

    const tableTop = yPosition;
    
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    
    pdf.text('CANTIDAD', 20, tableTop);
    pdf.text('DESCRIPCIÓN', 50, tableTop);
    pdf.text('IMPORTE', pageWidth - 20, tableTop, { align: 'right' });
    
    yPosition += 6;
    
    pdf.setDrawColor(200, 200, 200);
    pdf.line(20, yPosition, pageWidth - 20, yPosition);
    yPosition += 8;

    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    

    pdf.text((earning.noches_reservadas+1).toString(), 20, yPosition);
    pdf.text('Noches', 50, yPosition);
    pdf.text(`S/. ${parseFloat(earning.ganancias_netas_host).toFixed(2)}`, pageWidth - 20, yPosition, { align: 'right' });
    yPosition += 12;

    if (parseFloat(earning.ganancias_netas_plataforma) > 0) {
      pdf.text('1.00', 20, yPosition);
      pdf.text('Comisión de servicio', 50, yPosition);
      pdf.text(`S/. ${parseFloat(earning.ganancias_netas_plataforma).toFixed(2)}`, pageWidth - 20, yPosition, { align: 'right' });
      yPosition += 12;
    }

    pdf.setDrawColor(200, 200, 200);
    pdf.line(20, yPosition, pageWidth - 20, yPosition);
    yPosition += 10;

    const total = parseFloat(earning.monto_total);
    const subtotal = total / 1.18;
    const iva = total - subtotal;

    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    
    pdf.text('Subtotal', pageWidth - 60, yPosition, { align: 'right' });
    pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    pdf.text(`S/. ${subtotal.toFixed(2)}`, pageWidth - 20, yPosition, { align: 'right' });
    yPosition += 5;

    pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    pdf.text('IVA (18%)', pageWidth - 60, yPosition, { align: 'right' });
    pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    pdf.text(`S/. ${iva.toFixed(2)}`, pageWidth - 20, yPosition, { align: 'right' });
    yPosition += 8;

    pdf.setDrawColor(200, 200, 200);
    pdf.line(pageWidth - 80, yPosition, pageWidth - 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    pdf.text('TOTAL', pageWidth - 60, yPosition, { align: 'right' });
    pdf.text(`S/. ${total.toFixed(2)}`, pageWidth - 20, yPosition, { align: 'right' });
    yPosition += 20;

    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'italic');
    pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    
    const notaText = 'Gracias por hospedarse con nosotros. Esperamos su próxima visita :)';
    const splitNota = pdf.splitTextToSize(notaText, pageWidth - 40);
    pdf.text(splitNota, 20, yPosition);

    yPosition = 280;
    pdf.setFontSize(7);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(150, 150, 150);
    pdf.text(`Comprobante generado automáticamente el ${format(new Date(), 'dd/MM/yyyy HH:mm')} • Rentaflex`, pageWidth / 2, yPosition, { align: 'center' });

    pdf.save(`recibo-${numeroFormateado}-${earning.titulo_alojamiento.toLowerCase().replace(/\s+/g, '-')}.pdf`);

  } catch (error) {
    console.error('Error generando PDF:', error);
    throw new Error('Error al generar el PDF');
  }
};
