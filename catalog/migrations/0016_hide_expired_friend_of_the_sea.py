from django.db import migrations


def deactivate_expired_certificate(apps, schema_editor):
    QualityCertificate = apps.get_model('catalog', 'QualityCertificate')
    QualityCertificate.objects.using(schema_editor.connection.alias).filter(
        slug='friend-of-the-sea', is_active=True,
    ).update(is_active=False)


class Migration(migrations.Migration):
    dependencies = [
        ('catalog', '0015_form_submission_receipts'),
    ]

    operations = [
        migrations.RunPython(deactivate_expired_certificate, migrations.RunPython.noop),
    ]
